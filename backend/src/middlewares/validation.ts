import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';
import { IApiResponse } from '../types';

export const validate = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));

        const response: IApiResponse = {
          success: false,
          error: 'Dados inválidos',
          data: { errors },
        };

        res.status(400).json(response);
      } else {
        res.status(500).json({
          success: false,
          error: 'Erro interno do servidor',
        });
      }
    }
  };
};

// Middleware para validar apenas o body
export const validateBody = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));

        const response: IApiResponse = {
          success: false,
          error: 'Dados inválidos',
          data: { errors },
        };

        res.status(400).json(response);
      } else {
        res.status(500).json({
          success: false,
          error: 'Erro interno do servidor',
        });
      }
    }
  };
};

// Middleware para validar apenas query parameters
export const validateQuery = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync(req.query);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));

        const response: IApiResponse = {
          success: false,
          error: 'Parâmetros de consulta inválidos',
          data: { errors },
        };

        res.status(400).json(response);
      } else {
        res.status(500).json({
          success: false,
          error: 'Erro interno do servidor',
        });
      }
    }
  };
};

// Middleware para validar apenas params
export const validateParams = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync(req.params);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));

        const response: IApiResponse = {
          success: false,
          error: 'Parâmetros de rota inválidos',
          data: { errors },
        };

        res.status(400).json(response);
      } else {
        res.status(500).json({
          success: false,
          error: 'Erro interno do servidor',
        });
      }
    }
  };
};

// Middleware para sanitizar dados de entrada
export const sanitizeInput = (req: Request, res: Response, next: NextFunction): void => {
  // Sanitizar strings removendo caracteres perigosos
  const sanitizeString = (str: string): string => {
    return str
      .replace(/[<>]/g, '') // Remove < e >
      .replace(/javascript:/gi, '') // Remove javascript:
      .replace(/on\w+=/gi, '') // Remove event handlers
      .trim();
  };

  // Sanitizar objeto recursivamente
  const sanitizeObject = (obj: any): any => {
    if (typeof obj === 'string') {
      return sanitizeString(obj);
    }
    if (Array.isArray(obj)) {
      return obj.map(sanitizeObject);
    }
    if (obj && typeof obj === 'object') {
      const sanitized: any = {};
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          sanitized[key] = sanitizeObject(obj[key]);
        }
      }
      return sanitized;
    }
    return obj;
  };

  // Sanitizar body, query e params
  if (req.body) {
    req.body = sanitizeObject(req.body);
  }
  if (req.query) {
    req.query = sanitizeObject(req.query);
  }
  if (req.params) {
    req.params = sanitizeObject(req.params);
  }

  next();
};

// Middleware para validar se o ID é um CUID válido
export const validateId = (req: Request, res: Response, next: NextFunction): void => {
  const id = req.params.id;
  
  if (!id || !/^c[a-z0-9]{24}$/.test(id)) {
    res.status(400).json({
      success: false,
      error: 'ID inválido',
    });
    return;
  }

  next();
};

// Middleware para validar paginação
export const validatePagination = (req: Request, res: Response, next: NextFunction): void => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;

  if (page < 1) {
    res.status(400).json({
      success: false,
      error: 'Página deve ser maior que 0',
    });
    return;
  }

  if (limit < 1 || limit > 100) {
    res.status(400).json({
      success: false,
      error: 'Limite deve estar entre 1 e 100',
    });
    return;
  }

  next();
}; 