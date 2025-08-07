import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { validateBody, validateParams } from '../middlewares/validation';
import { updateUserSchema, idParamSchema } from '../utils/validations';
import { authenticateToken, requireAdmin } from '../middlewares/auth';
import { logDataAccess, logDataModification } from '../utils/logger';
import { IApiResponse, IUser, IUpdateUser } from '../types';

const router = Router();
const prisma = new PrismaClient();

// Listar usuários
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        active: true,
        avatar: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { name: 'asc' },
    });

    logDataAccess(req.user!.id, 'users', 'READ', { count: users.length });

    const response: IApiResponse<IUser[]> = {
      success: true,
      data: users as IUser[],
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao listar usuários:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// Buscar usuário por ID
router.get('/:id', authenticateToken, requireAdmin, validateParams(idParamSchema), async (req, res) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        active: true,
        avatar: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Usuário não encontrado',
      });
    }

    logDataAccess(req.user!.id, 'users', 'READ', { userId: id });

    const response: IApiResponse<IUser> = {
      success: true,
      data: user as IUser,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// Atualizar usuário
router.put('/:id', authenticateToken, requireAdmin, validateParams(idParamSchema), validateBody(updateUserSchema), async (req, res) => {
  try {
    const { id } = req.params;
    const userData: IUpdateUser = req.body;

    const existingUser = await prisma.user.findUnique({
      where: { id },
    });

    if (!existingUser) {
      return res.status(404).json({
        success: false,
        error: 'Usuário não encontrado',
      });
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: {
        ...userData,
        updatedAt: new Date(),
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        active: true,
        avatar: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    logDataModification(req.user!.id, 'users', 'UPDATE', existingUser, updatedUser);

    const response: IApiResponse<IUser> = {
      success: true,
      data: updatedUser as IUser,
      message: 'Usuário atualizado com sucesso',
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

export default router; 