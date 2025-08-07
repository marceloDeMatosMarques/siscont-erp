import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { validateBody, validateParams } from '../middlewares/validation';
import { 
  createCategorySchema, 
  updateCategorySchema, 
  idParamSchema 
} from '../utils/validations';
import { authenticateToken, requireManager } from '../middlewares/auth';
import { logDataAccess, logDataModification } from '../utils/logger';
import { 
  IApiResponse, 
  ICategory, 
  ICreateCategory, 
  IUpdateCategory 
} from '../types';

const router = Router();
const prisma = new PrismaClient();

// ========================================
// LISTAR CATEGORIAS
// ========================================

router.get('/', authenticateToken, async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      where: { active: true },
      include: {
        parent: true,
        children: true,
      },
      orderBy: [
        { sortOrder: 'asc' },
        { name: 'asc' },
      ],
    });

    // Log de acesso
    logDataAccess(req.user!.id, 'categories', 'READ', { count: categories.length });

    const response: IApiResponse<ICategory[]> = {
      success: true,
      data: categories as ICategory[],
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao listar categorias:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// BUSCAR CATEGORIA POR ID
// ========================================

router.get('/:id', authenticateToken, validateParams(idParamSchema), async (req, res) => {
  try {
    const { id } = req.params;

    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        parent: true,
        children: true,
      },
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Categoria não encontrada',
      });
    }

    // Log de acesso
    logDataAccess(req.user!.id, 'categories', 'READ', { categoryId: id });

    const response: IApiResponse<ICategory> = {
      success: true,
      data: category as ICategory,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao buscar categoria:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// CRIAR CATEGORIA
// ========================================

router.post('/', authenticateToken, requireManager, validateBody(createCategorySchema), async (req, res) => {
  try {
    const categoryData: ICreateCategory = req.body;

    // Verificar se nome já existe na mesma hierarquia
    const existingCategory = await prisma.category.findFirst({
      where: { 
        name: categoryData.name,
        parentId: categoryData.parentId || null,
      },
    });

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        error: 'Nome da categoria já existe nesta hierarquia',
      });
    }

    // Criar categoria
    const newCategory = await prisma.category.create({
      data: {
        ...categoryData,
        createdBy: req.user!.id,
        updatedBy: req.user!.id,
      },
      include: {
        parent: true,
        children: true,
      },
    });

    // Log de criação
    logDataModification(req.user!.id, 'categories', 'CREATE', undefined, newCategory);

    const response: IApiResponse<ICategory> = {
      success: true,
      data: newCategory as ICategory,
      message: 'Categoria criada com sucesso',
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Erro ao criar categoria:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// ATUALIZAR CATEGORIA
// ========================================

router.put('/:id', authenticateToken, requireManager, validateParams(idParamSchema), validateBody(updateCategorySchema), async (req, res) => {
  try {
    const { id } = req.params;
    const categoryData: IUpdateCategory = req.body;

    // Verificar se categoria existe
    const existingCategory = await prisma.category.findUnique({
      where: { id },
    });

    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        error: 'Categoria não encontrada',
      });
    }

    // Verificar se nome já existe na mesma hierarquia (se foi alterado)
    if (categoryData.name && categoryData.name !== existingCategory.name) {
      const nameExists = await prisma.category.findFirst({
        where: { 
          name: categoryData.name,
          parentId: categoryData.parentId || existingCategory.parentId || null,
        },
      });

      if (nameExists) {
        return res.status(400).json({
          success: false,
          error: 'Nome da categoria já existe nesta hierarquia',
        });
      }
    }

    // Atualizar categoria
    const updatedCategory = await prisma.category.update({
      where: { id },
      data: {
        ...categoryData,
        updatedBy: req.user!.id,
      },
      include: {
        parent: true,
        children: true,
      },
    });

    // Log de atualização
    logDataModification(req.user!.id, 'categories', 'UPDATE', existingCategory, updatedCategory);

    const response: IApiResponse<ICategory> = {
      success: true,
      data: updatedCategory as ICategory,
      message: 'Categoria atualizada com sucesso',
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao atualizar categoria:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// EXCLUIR CATEGORIA
// ========================================

router.delete('/:id', authenticateToken, requireManager, validateParams(idParamSchema), async (req, res) => {
  try {
    const { id } = req.params;

    // Verificar se categoria existe
    const existingCategory = await prisma.category.findUnique({
      where: { id },
    });

    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        error: 'Categoria não encontrada',
      });
    }

    // Verificar se há produtos relacionados
    const productsCount = await prisma.product.count({
      where: { categoryId: id },
    });

    if (productsCount > 0) {
      return res.status(400).json({
        success: false,
        error: `Não é possível excluir categoria com ${productsCount} produto(s) relacionado(s)`,
      });
    }

    // Excluir categoria
    await prisma.category.delete({
      where: { id },
    });

    // Log de exclusão
    logDataModification(req.user!.id, 'categories', 'DELETE', existingCategory, undefined);

    const response: IApiResponse = {
      success: true,
      message: 'Categoria excluída com sucesso',
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao excluir categoria:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

export default router; 