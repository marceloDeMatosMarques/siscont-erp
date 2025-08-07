import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { validateBody, validateParams } from '../middlewares/validation';
import { createMovementSchema, idParamSchema } from '../utils/validations';
import { authenticateToken, requireManager } from '../middlewares/auth';
import { logDataAccess, logDataModification } from '../utils/logger';
import { IApiResponse, IMovement, ICreateMovement } from '../types';

const router = Router();
const prisma = new PrismaClient();

// Listar movimentações
router.get('/', authenticateToken, async (req, res) => {
  try {
    const movements = await prisma.movement.findMany({
      include: {
        product: {
          include: {
            category: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    logDataAccess(req.user!.id, 'movements', 'READ', { count: movements.length });

    const response: IApiResponse<IMovement[]> = {
      success: true,
      data: movements as IMovement[],
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao listar movimentações:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// Criar movimentação
router.post('/', authenticateToken, requireManager, validateBody(createMovementSchema), async (req, res) => {
  try {
    const movementData: ICreateMovement = req.body;

    // Verificar se produto existe
    const product = await prisma.product.findUnique({
      where: { id: movementData.productId },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Produto não encontrado',
      });
    }

    // Calcular novo estoque
    let newStock = product.stock;
    if (movementData.type === 'ENTRY') {
      newStock += movementData.quantity;
    } else if (movementData.type === 'EXIT') {
      if (product.stock < movementData.quantity) {
        return res.status(400).json({
          success: false,
          error: 'Estoque insuficiente para saída',
        });
      }
      newStock -= movementData.quantity;
    }

    // Criar movimentação e atualizar estoque
    const [movement] = await prisma.$transaction([
      prisma.movement.create({
        data: {
          ...movementData,
          createdBy: req.user!.id,
          updatedBy: req.user!.id,
        },
        include: {
          product: {
            include: {
              category: true,
            },
          },
        },
      }),
      prisma.product.update({
        where: { id: movementData.productId },
        data: { stock: newStock },
      }),
    ]);

    logDataModification(req.user!.id, 'movements', 'CREATE', undefined, movement);

    const response: IApiResponse<IMovement> = {
      success: true,
      data: movement as IMovement,
      message: 'Movimentação criada com sucesso',
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Erro ao criar movimentação:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

export default router; 