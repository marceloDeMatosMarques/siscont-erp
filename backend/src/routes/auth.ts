import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { validateBody } from '../middlewares/validation';
import { loginSchema, createUserSchema } from '../utils/validations';
import { authenticateToken, requireAdmin } from '../middlewares/auth';
import { authRateLimit } from '../middlewares/security';
import { logLoginAttempt, logSecurityEvent } from '../utils/logger';
import { IApiResponse, ILoginRequest, ICreateUser, IUser } from '../types';

const router = Router();
const prisma = new PrismaClient();

// ========================================
// LOGIN
// ========================================

router.post('/login', authRateLimit, validateBody(loginSchema), async (req, res) => {
  try {
    const { email, password }: ILoginRequest = req.body;
    const ip = req.ip || req.connection.remoteAddress || 'unknown';

    // Buscar usuário
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!user || !user.active) {
      logLoginAttempt(email, false, ip, req.get('User-Agent'));
      
      return res.status(401).json({
        success: false,
        error: 'Email ou senha inválidos',
      });
    }

    // Verificar senha
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      logLoginAttempt(email, false, ip, req.get('User-Agent'));
      
      return res.status(401).json({
        success: false,
        error: 'Email ou senha inválidos',
      });
    }

    // Gerar token JWT
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      return res.status(500).json({
        success: false,
        error: 'Erro de configuração do servidor',
      });
    }
    
    const token = (jwt as any).sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
      },
      jwtSecret,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '24h',
      }
    );

    // Log de sucesso
    logLoginAttempt(email, true, ip, req.get('User-Agent'));

    // Retornar dados do usuário (sem senha) e token
    const userResponse: IUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      active: user.active,
      avatar: user.avatar || undefined,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    const response: IApiResponse<{ user: IUser; token: string }> = {
      success: true,
      data: {
        user: userResponse,
        token,
      },
      message: 'Login realizado com sucesso',
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error('Erro no login:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// REGISTRO (apenas admin)
// ========================================

router.post('/register', authenticateToken, requireAdmin, validateBody(createUserSchema), async (req, res) => {
  try {
    const userData: ICreateUser = req.body;

    // Verificar se email já existe
    const existingUser = await prisma.user.findUnique({
      where: { email: userData.email.toLowerCase() },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'Email já cadastrado',
      });
    }

    // Criptografar senha
    const hashedPassword = await bcrypt.hash(userData.password, 12);

    // Criar usuário
    const newUser = await prisma.user.create({
      data: {
        name: userData.name,
        email: userData.email.toLowerCase(),
        password: hashedPassword,
        role: userData.role || 'USER',
        active: true,
      },
    });

    // Log de auditoria
    logSecurityEvent('USER_CREATED', {
      createdBy: req.user?.id,
      newUserId: newUser.id,
      email: newUser.email,
      role: newUser.role,
    });

    // Retornar dados do usuário (sem senha)
    const userResponse: IUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      active: newUser.active,
      avatar: newUser.avatar || undefined,
      createdAt: newUser.createdAt,
      updatedAt: newUser.updatedAt,
    };

    const response: IApiResponse<IUser> = {
      success: true,
      data: userResponse,
      message: 'Usuário criado com sucesso',
    };

    return res.status(201).json(response);
  } catch (error) {
    console.error('Erro no registro:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// VERIFICAR TOKEN
// ========================================

router.get('/verify', authenticateToken, async (req, res) => {
  try {
    const response: IApiResponse<IUser> = {
      success: true,
      data: req.user!,
      message: 'Token válido',
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error('Erro na verificação do token:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// REFRESH TOKEN
// ========================================

router.post('/refresh', authenticateToken, async (req, res) => {
  try {
    // Gerar novo token
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      return res.status(500).json({
        success: false,
        error: 'Erro de configuração do servidor',
      });
    }
    
    const token = (jwt as any).sign(
      {
        userId: req.user!.id,
        email: req.user!.email,
        role: req.user!.role,
      },
      jwtSecret,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '24h',
      }
    );

    const response: IApiResponse<{ token: string }> = {
      success: true,
      data: { token },
      message: 'Token renovado com sucesso',
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error('Erro no refresh do token:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// LOGOUT
// ========================================

router.post('/logout', authenticateToken, async (req, res) => {
  try {
    // Log de logout
    logSecurityEvent('USER_LOGOUT', {
      userId: req.user?.id,
      email: req.user?.email,
    });

    const response: IApiResponse = {
      success: true,
      message: 'Logout realizado com sucesso',
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error('Erro no logout:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

// ========================================
// ALTERAR SENHA
// ========================================

router.post('/change-password', authenticateToken, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        error: 'Senha atual e nova senha são obrigatórias',
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        error: 'Nova senha deve ter pelo menos 6 caracteres',
      });
    }

    // Buscar usuário com senha
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Usuário não encontrado',
      });
    }

    // Verificar senha atual
    const isValidPassword = await bcrypt.compare(currentPassword, user.password);

    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: 'Senha atual incorreta',
      });
    }

    // Criptografar nova senha
    const hashedNewPassword = await bcrypt.hash(newPassword, 12);

    // Atualizar senha
    await prisma.user.update({
      where: { id: req.user!.id },
      data: { password: hashedNewPassword },
    });

    // Log de auditoria
    logSecurityEvent('PASSWORD_CHANGED', {
      userId: req.user?.id,
      email: req.user?.email,
    });

    const response: IApiResponse = {
      success: true,
      message: 'Senha alterada com sucesso',
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error('Erro na alteração de senha:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro interno do servidor',
    });
  }
});

export default router; 