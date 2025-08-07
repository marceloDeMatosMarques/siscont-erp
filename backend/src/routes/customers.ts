import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { validateBody, validateParams } from '../middlewares/validation';
import { createCustomerSchema, updateCustomerSchema, idParamSchema } from '../utils/validations';
import { authenticateToken, requireManager } from '../middlewares/auth';
import { logDataAccess, logDataModification } from '../utils/logger';
import { IApiResponse, ICustomer, ICreateCustomer, IUpdateCustomer } from '@/types';

const router = Router();
const prisma = new PrismaClient();

// Listar clientes
router.get('/', authenticateToken, async (req, res) => {
  try {
    const customers = await prisma.customer.findMany({
      where: { active: true },
      orderBy: { name: 'asc' },
    });

    logDataAccess(req.user!.id, 'customers', 'READ', { count: customers.length });

    const response: IApiResponse<ICustomer[]> = {
      success: true,
      data: customers as ICustomer[],
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao listar clientes:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// Buscar cliente por ID
router.get('/:id', authenticateToken, validateParams(idParamSchema), async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await prisma.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        error: 'Cliente não encontrado',
      });
    }

    logDataAccess(req.user!.id, 'customers', 'READ', { customerId: id });

    const response: IApiResponse<ICustomer> = {
      success: true,
      data: customer as ICustomer,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao buscar cliente:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// Criar cliente
router.post('/', authenticateToken, requireManager, validateBody(createCustomerSchema), async (req, res) => {
  try {
    const customerData: ICreateCustomer = req.body;

    const newCustomer = await prisma.customer.create({
      data: {
        ...customerData,
        createdBy: req.user!.id,
        updatedBy: req.user!.id,
      },
    });

    logDataModification(req.user!.id, 'customers', 'CREATE', undefined, newCustomer);

    const response: IApiResponse<ICustomer> = {
      success: true,
      data: newCustomer as ICustomer,
      message: 'Cliente criado com sucesso',
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Erro ao criar cliente:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// Atualizar cliente
router.put('/:id', authenticateToken, requireManager, validateParams(idParamSchema), validateBody(updateCustomerSchema), async (req, res) => {
  try {
    const { id } = req.params;
    const customerData: IUpdateCustomer = req.body;

    const existingCustomer = await prisma.customer.findUnique({
      where: { id },
    });

    if (!existingCustomer) {
      return res.status(404).json({
        success: false,
        error: 'Cliente não encontrado',
      });
    }

    const updatedCustomer = await prisma.customer.update({
      where: { id },
      data: {
        ...customerData,
        updatedBy: req.user!.id,
      },
    });

    logDataModification(req.user!.id, 'customers', 'UPDATE', existingCustomer, updatedCustomer);

    const response: IApiResponse<ICustomer> = {
      success: true,
      data: updatedCustomer as ICustomer,
      message: 'Cliente atualizado com sucesso',
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao atualizar cliente:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

export default router; 
