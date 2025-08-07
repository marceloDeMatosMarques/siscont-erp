import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { validateBody, validateParams } from '../middlewares/validation';
import { createOrderSchema, idParamSchema } from '../utils/validations';
import { authenticateToken, requireManager } from '../middlewares/auth';
import { logDataAccess, logDataModification } from '../utils/logger';
import { IApiResponse, IOrder, ICreateOrder } from '../types';

const router = Router();
const prisma = new PrismaClient();

// Listar pedidos
router.get('/', authenticateToken, async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        customer: true,
        items: {
          include: {
            product: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    logDataAccess(req.user!.id, 'orders', 'READ', { count: orders.length });

    const response: IApiResponse<IOrder[]> = {
      success: true,
      data: orders as IOrder[],
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao listar pedidos:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// Criar pedido
router.post('/', authenticateToken, requireManager, validateBody(createOrderSchema), async (req, res) => {
  try {
    const orderData: ICreateOrder = req.body;

    // Verificar se cliente existe
    const customer = await prisma.customer.findUnique({
      where: { id: orderData.customerId },
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        error: 'Cliente não encontrado',
      });
    }

    // Verificar produtos e estoque
    for (const item of orderData.items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        return res.status(404).json({
          success: false,
          error: `Produto ${item.productId} não encontrado`,
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          error: `Estoque insuficiente para o produto ${product.name}`,
        });
      }
    }

    // Calcular total
    const total = orderData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0) - (orderData.discount || 0);

    // Gerar número do pedido
    const orderNumber = `PED-${Date.now()}`;

    // Criar pedido e itens
    const order = await prisma.order.create({
      data: {
        number: orderNumber,
        customerId: orderData.customerId,
        total,
        discount: orderData.discount || 0,
        notes: orderData.notes,
        createdBy: req.user!.id,
        updatedBy: req.user!.id,
        items: {
          create: orderData.items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
            total: item.price * item.quantity,
          })),
        },
      },
      include: {
        customer: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    // Atualizar estoque dos produtos
    for (const item of orderData.items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      });
    }

    logDataModification(req.user!.id, 'orders', 'CREATE', undefined, order);

    const response: IApiResponse<IOrder> = {
      success: true,
      data: order as IOrder,
      message: 'Pedido criado com sucesso',
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Erro ao criar pedido:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

export default router; 