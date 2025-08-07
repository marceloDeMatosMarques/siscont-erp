import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { authenticateToken, requireRole } from '../middlewares/auth';
import { validateBody } from '../middlewares/validation';
import { createTagSchema, updateTagSchema } from '../utils/validations';
import { logger } from '../utils/logger';

const router = Router();
const prisma = new PrismaClient();

// ========================================
// GET /api/tags - Listar todas as tags
// ========================================
router.get('/', authenticateToken, async (req, res) => {
  try {
    const tags = await prisma.tag.findMany({
      where: {
        active: true,
      },
      orderBy: {
        name: 'asc',
      },
    });

    logger.info(`Tags listadas por usuário ${req.user?.id}`);

    return res.json({
      success: true,
      data: tags,
      message: 'Tags listadas com sucesso',
    });
  } catch (error) {
    logger.error('Erro ao listar tags:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// GET /api/tags/:id - Buscar tag por ID
// ========================================
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const tag = await prisma.tag.findUnique({
      where: { id },
      include: {
        products: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                code: true,
              },
            },
          },
        },
      },
    });

    if (!tag) {
      return res.status(404).json({
        success: false,
        error: 'Tag não encontrada',
      });
    }

    logger.info(`Tag ${id} visualizada por usuário ${req.user?.id}`);

    return res.json({
      success: true,
      data: tag,
      message: 'Tag encontrada com sucesso',
    });
  } catch (error) {
    logger.error('Erro ao buscar tag:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// POST /api/tags - Criar nova tag
// ========================================
router.post('/', authenticateToken, requireRole(['admin', 'manager']), validateBody(createTagSchema), async (req, res) => {
  try {
    const { name, color } = req.body;

    // Verificar se já existe uma tag com o mesmo nome
    const existingTag = await prisma.tag.findFirst({
      where: {
        name: {
          equals: name,
          mode: 'insensitive',
        },
      },
    });

    if (existingTag) {
      return res.status(400).json({
        success: false,
        error: 'Já existe uma tag com este nome',
      });
    }

    const tag = await prisma.tag.create({
      data: {
        name,
        color,
      },
    });

    // Log de auditoria
    await prisma.auditLog.create({
      data: {
        action: 'CREATE',
        entity: 'Tag',
        entityId: tag.id,
        userId: req.user!.id,
        details: `Tag criada: ${name}`,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent') || '',
      },
    });

    logger.info(`Tag criada por usuário ${req.user?.id}: ${name}`);

    return res.status(201).json({
      success: true,
      data: tag,
      message: 'Tag criada com sucesso',
    });
  } catch (error) {
    logger.error('Erro ao criar tag:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// PUT /api/tags/:id - Atualizar tag
// ========================================
router.put('/:id', authenticateToken, requireRole(['admin', 'manager']), validateBody(updateTagSchema), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, color, active } = req.body;

    // Verificar se a tag existe
    const existingTag = await prisma.tag.findUnique({
      where: { id },
    });

    if (!existingTag) {
      return res.status(404).json({
        success: false,
        error: 'Tag não encontrada',
      });
    }

    // Se o nome foi alterado, verificar se já existe outra tag com o mesmo nome
    if (name && name !== existingTag.name) {
      const duplicateTag = await prisma.tag.findFirst({
        where: {
          name: {
            equals: name,
            mode: 'insensitive',
          },
          id: {
            not: id,
          },
        },
      });

      if (duplicateTag) {
        return res.status(400).json({
          success: false,
          error: 'Já existe uma tag com este nome',
        });
      }
    }

    const tag = await prisma.tag.update({
      where: { id },
      data: {
        name,
        color,
        active,
      },
    });

    // Log de auditoria
    await prisma.auditLog.create({
      data: {
        action: 'UPDATE',
        entity: 'Tag',
        entityId: tag.id,
        userId: req.user!.id,
        details: `Tag atualizada: ${name}`,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent') || '',
      },
    });

    logger.info(`Tag atualizada por usuário ${req.user?.id}: ${name}`);

    return res.json({
      success: true,
      data: tag,
      message: 'Tag atualizada com sucesso',
    });
  } catch (error) {
    logger.error('Erro ao atualizar tag:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// DELETE /api/tags/:id - Excluir tag
// ========================================
router.delete('/:id', authenticateToken, requireRole(['admin', 'manager']), async (req, res) => {
  try {
    const { id } = req.params;

    // Verificar se a tag existe
    const tag = await prisma.tag.findUnique({
      where: { id },
      include: {
        products: {
          take: 1,
        },
      },
    });

    if (!tag) {
      return res.status(404).json({
        success: false,
        error: 'Tag não encontrada',
      });
    }

    // Verificar se há produtos associados
    if (tag.products.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Não é possível excluir uma tag que possui produtos associados',
      });
    }

    await prisma.tag.delete({
      where: { id },
    });

    // Log de auditoria
    await prisma.auditLog.create({
      data: {
        action: 'DELETE',
        entity: 'Tag',
        entityId: id,
        userId: req.user!.id,
        details: `Tag excluída: ${tag.name}`,
        ipAddress: req.ip,
        userAgent: req.get('User-Agent') || '',
      },
    });

    logger.info(`Tag excluída por usuário ${req.user?.id}: ${tag.name}`);

    return res.json({
      success: true,
      message: 'Tag excluída com sucesso',
    });
  } catch (error) {
    logger.error('Erro ao excluir tag:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

export default router; 