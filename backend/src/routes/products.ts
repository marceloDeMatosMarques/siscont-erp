import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { validateBody, validateQuery, validateParams } from '../middlewares/validation';
import { 
  createProductSchema, 
  updateProductSchema, 
  productFiltersSchema,
  idParamSchema 
} from '../utils/validations';
import { authenticateToken, requireManager } from '../middlewares/auth';
import { createRateLimit } from '../middlewares/security';
import { logDataAccess, logDataModification } from '../utils/logger';
import { 
  IApiResponse, 
  IProduct, 
  ICreateProduct, 
  IUpdateProduct, 
  IProductFilters,
  IPaginationResponse 
} from '../types';

const router = Router();
const prisma = new PrismaClient();

// ========================================
// LISTAR PRODUTOS
// ========================================

router.get('/', authenticateToken, validateQuery(productFiltersSchema), async (req, res) => {
  try {
    const filters: IProductFilters = req.query;
    const page = parseInt(filters.page?.toString() || '1');
    const limit = parseInt(filters.limit?.toString() || '10');
    const skip = (page - 1) * limit;

    // Construir where clause
    const where: any = {};

    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { code: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    if (filters.categoryId) {
      where.categoryId = filters.categoryId;
    }

    if (filters.active !== undefined) {
      where.active = filters.active;
    }

    if (filters.minPrice !== undefined) {
      where.price = { gte: filters.minPrice };
    }

    if (filters.maxPrice !== undefined) {
      where.price = { ...where.price, lte: filters.maxPrice };
    }

    if (filters.lowStock) {
      where.stock = { lte: { minStock: true } };
    }

    // Construir orderBy
    const orderBy: any = {};
    if (filters.sortBy) {
      orderBy[filters.sortBy] = filters.sortOrder || 'desc';
    } else {
      orderBy.createdAt = 'desc';
    }

    // Buscar produtos com paginação
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          category: true,
        },
        orderBy,
        skip,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    // Log de acesso
    logDataAccess(req.user!.id, 'products', 'READ', { filters, count: products.length });

    // Calcular informações de paginação
    const totalPages = Math.ceil(total / limit);
    const hasNext = page < totalPages;
    const hasPrev = page > 1;

    const response: IApiResponse<IPaginationResponse<IProduct>> = {
      success: true,
      data: {
        data: products as IProduct[],
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext,
          hasPrev,
        },
      },
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao listar produtos:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// BUSCAR PRODUTO POR ID
// ========================================

router.get('/:id', authenticateToken, validateParams(idParamSchema), async (req, res) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Produto não encontrado',
      });
    }

    // Log de acesso
    logDataAccess(req.user!.id, 'products', 'READ', { productId: id });

    const response: IApiResponse<IProduct> = {
      success: true,
      data: product as IProduct,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao buscar produto:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// CRIAR PRODUTO
// ========================================

router.post('/', authenticateToken, requireManager, createRateLimit, validateBody(createProductSchema), async (req, res) => {
  try {
    const productData: ICreateProduct = req.body;

    // Verificar se código já existe
    const existingProduct = await prisma.product.findUnique({
      where: { code: productData.code },
    });

    if (existingProduct) {
      return res.status(400).json({
        success: false,
        error: 'Código do produto já existe',
      });
    }

    // Criar produto
    const newProduct = await prisma.product.create({
      data: {
        ...productData,
        createdBy: req.user!.id,
        updatedBy: req.user!.id,
      },
      include: {
        category: true,
      },
    });

    // Log de criação
    logDataModification(req.user!.id, 'products', 'CREATE', undefined, newProduct);

    const response: IApiResponse<IProduct> = {
      success: true,
      data: newProduct as IProduct,
      message: 'Produto criado com sucesso',
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Erro ao criar produto:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// ATUALIZAR PRODUTO
// ========================================

router.put('/:id', authenticateToken, requireManager, validateParams(idParamSchema), validateBody(updateProductSchema), async (req, res) => {
  try {
    const { id } = req.params;
    const productData: IUpdateProduct = req.body;

    // Verificar se produto existe
    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        error: 'Produto não encontrado',
      });
    }

    // Verificar se código já existe (se foi alterado)
    if (productData.code && productData.code !== existingProduct.code) {
      const codeExists = await prisma.product.findUnique({
        where: { code: productData.code },
      });

      if (codeExists) {
        return res.status(400).json({
          success: false,
          error: 'Código do produto já existe',
        });
      }
    }

    // Atualizar produto
    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        ...productData,
        updatedBy: req.user!.id,
      },
      include: {
        category: true,
      },
    });

    // Log de atualização
    logDataModification(req.user!.id, 'products', 'UPDATE', existingProduct, updatedProduct);

    const response: IApiResponse<IProduct> = {
      success: true,
      data: updatedProduct as IProduct,
      message: 'Produto atualizado com sucesso',
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao atualizar produto:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// EXCLUIR PRODUTO
// ========================================

router.delete('/:id', authenticateToken, requireManager, validateParams(idParamSchema), async (req, res) => {
  try {
    const { id } = req.params;

    // Verificar se produto existe
    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        error: 'Produto não encontrado',
      });
    }

    // Verificar se há movimentações ou pedidos relacionados
    const [movements, orderItems] = await Promise.all([
      prisma.movement.findFirst({ where: { productId: id } }),
      prisma.orderItem.findFirst({ where: { productId: id } }),
    ]);

    if (movements || orderItems) {
      return res.status(400).json({
        success: false,
        error: 'Não é possível excluir produto com movimentações ou pedidos relacionados',
      });
    }

    // Excluir produto
    await prisma.product.delete({
      where: { id },
    });

    // Log de exclusão
    logDataModification(req.user!.id, 'products', 'DELETE', existingProduct, undefined);

    const response: IApiResponse = {
      success: true,
      message: 'Produto excluído com sucesso',
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao excluir produto:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// PRODUTOS COM ESTOQUE BAIXO
// ========================================

router.get('/low-stock/list', authenticateToken, async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: {
        stock: {
          lte: { minStock: true },
        },
        active: true,
      },
      include: {
        category: true,
      },
      orderBy: {
        stock: 'asc',
      },
    });

    // Log de acesso
    logDataAccess(req.user!.id, 'products', 'READ_LOW_STOCK', { count: products.length });

    const response: IApiResponse<IProduct[]> = {
      success: true,
      data: products as IProduct[],
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao buscar produtos com estoque baixo:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// ESTATÍSTICAS DE PRODUTOS
// ========================================

router.get('/stats/summary', authenticateToken, async (req, res) => {
  try {
    const [
      totalProducts,
      activeProducts,
      lowStockProducts,
      totalValue,
      categoriesCount,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { active: true } }),
      prisma.product.count({
        where: {
          stock: { lte: { minStock: true } },
          active: true,
        },
      }),
      prisma.product.aggregate({
        _sum: {
          stock: true,
        },
        where: { active: true },
      }),
      prisma.category.count({ where: { active: true } }),
    ]);

    // Log de acesso
    logDataAccess(req.user!.id, 'products', 'READ_STATS', {
      totalProducts,
      activeProducts,
      lowStockProducts,
    });

    const response: IApiResponse = {
      success: true,
      data: {
        totalProducts,
        activeProducts,
        lowStockProducts,
        totalStock: totalValue._sum.stock || 0,
        categoriesCount,
      },
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// BUSCAR PRODUTOS POR CATEGORIA
// ========================================

router.get('/category/:categoryId', authenticateToken, validateParams(idParamSchema), async (req, res) => {
  try {
    const { categoryId } = req.params;
    const page = parseInt(req.query.page?.toString() || '1');
    const limit = parseInt(req.query.limit?.toString() || '10');
    const skip = (page - 1) * limit;

    // Verificar se categoria existe
    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        error: 'Categoria não encontrada',
      });
    }

    // Buscar produtos da categoria
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where: {
          categoryId,
          active: true,
        },
        include: {
          category: true,
        },
        orderBy: {
          name: 'asc',
        },
        skip,
        take: limit,
      }),
      prisma.product.count({
        where: {
          categoryId,
          active: true,
        },
      }),
    ]);

    // Log de acesso
    logDataAccess(req.user!.id, 'products', 'READ_BY_CATEGORY', {
      categoryId,
      count: products.length,
    });

    // Calcular informações de paginação
    const totalPages = Math.ceil(total / limit);
    const hasNext = page < totalPages;
    const hasPrev = page > 1;

    const response: IApiResponse<IPaginationResponse<IProduct>> = {
      success: true,
      data: {
        data: products as IProduct[],
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext,
          hasPrev,
        },
      },
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao buscar produtos por categoria:', error);
    res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

export default router; 