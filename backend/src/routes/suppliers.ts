import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { validateBody, validateParams } from '../middlewares/validation';
import { createSupplierSchema, updateSupplierSchema, idParamSchema } from '../utils/validations';
import { authenticateToken, requireManager } from '../middlewares/auth';
import { logDataAccess, logDataModification } from '../utils/logger';
import { IApiResponse, ISupplier, ICreateSupplier, IUpdateSupplier } from '../types';

const router = Router();
const prisma = new PrismaClient();

// Listar fornecedores
router.get('/', authenticateToken, async (req, res) => {
  try {
    const suppliers = await prisma.supplier.findMany({
      where: { active: true },
      orderBy: { name: 'asc' },
    });

    logDataAccess(req.user!.id, 'suppliers', 'READ', { count: suppliers.length });

    const response: IApiResponse<ISupplier[]> = {
      success: true,
      data: suppliers as ISupplier[],
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao listar fornecedores:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// Buscar fornecedor por ID
router.get('/:id', authenticateToken, validateParams(idParamSchema), async (req, res) => {
  try {
    const { id } = req.params;

    const supplier = await prisma.supplier.findUnique({
      where: { id },
    });

    if (!supplier) {
      return res.status(404).json({
        success: false,
        error: 'Fornecedor não encontrado',
      });
    }

    logDataAccess(req.user!.id, 'suppliers', 'READ', { supplierId: id });

    const response: IApiResponse<ISupplier> = {
      success: true,
      data: supplier as ISupplier,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao buscar fornecedor:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// Criar fornecedor
router.post('/', authenticateToken, requireManager, validateBody(createSupplierSchema), async (req, res) => {
  try {
    const supplierData: ICreateSupplier = req.body;

    const newSupplier = await prisma.supplier.create({
      data: {
        ...supplierData,
        createdBy: req.user!.id,
        updatedBy: req.user!.id,
      },
    });

    logDataModification(req.user!.id, 'suppliers', 'CREATE', undefined, newSupplier);

    const response: IApiResponse<ISupplier> = {
      success: true,
      data: newSupplier as ISupplier,
      message: 'Fornecedor criado com sucesso',
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Erro ao criar fornecedor:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// Atualizar fornecedor
router.put('/:id', authenticateToken, requireManager, validateParams(idParamSchema), validateBody(updateSupplierSchema), async (req, res) => {
  try {
    const { id } = req.params;
    const supplierData: IUpdateSupplier = req.body;

    const existingSupplier = await prisma.supplier.findUnique({
      where: { id },
    });

    if (!existingSupplier) {
      return res.status(404).json({
        success: false,
        error: 'Fornecedor não encontrado',
      });
    }

    const updatedSupplier = await prisma.supplier.update({
      where: { id },
      data: {
        ...supplierData,
        updatedBy: req.user!.id,
      },
    });

    logDataModification(req.user!.id, 'suppliers', 'UPDATE', existingSupplier, updatedSupplier);

    const response: IApiResponse<ISupplier> = {
      success: true,
      data: updatedSupplier as ISupplier,
      message: 'Fornecedor atualizado com sucesso',
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao atualizar fornecedor:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

export default router; 
