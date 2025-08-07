import { Router } from 'express';
import { authenticateToken, requireManager } from '../middlewares/auth';
import { validateBody, validateQuery, validateParams } from '../middlewares/validation';
import { createPayableSchema, updatePayableSchema, payableFiltersSchema, idParamSchema } from '../utils/validations';

const router = Router();

// GET /api/payables - Listar contas a pagar
router.get('/', 
  authenticateToken, 
  validateQuery(payableFiltersSchema),
  async (req, res) => {
    try {
      // TODO: Implementar listagem de contas a pagar
      res.json({
        success: true,
        data: [],
        message: 'Lista de contas a pagar'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }
);

// POST /api/payables - Criar conta a pagar
router.post('/',
  authenticateToken,
  requireManager,
  validateBody(createPayableSchema),
  async (req, res) => {
    try {
      // TODO: Implementar criação de conta a pagar
      res.status(201).json({
        success: true,
        data: req.body,
        message: 'Conta a pagar criada com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }
);

// GET /api/payables/:id - Buscar conta a pagar por ID
router.get('/:id',
  authenticateToken,
  validateParams(idParamSchema),
  async (req, res) => {
    try {
      // TODO: Implementar busca por ID
      res.json({
        success: true,
        data: { id: req.params.id },
        message: 'Conta a pagar encontrada'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }
);

// PUT /api/payables/:id - Atualizar conta a pagar
router.put('/:id',
  authenticateToken,
  requireManager,
  validateParams(idParamSchema),
  validateBody(updatePayableSchema),
  async (req, res) => {
    try {
      // TODO: Implementar atualização
      res.json({
        success: true,
        data: { id: req.params.id, ...req.body },
        message: 'Conta a pagar atualizada com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }
);

// DELETE /api/payables/:id - Excluir conta a pagar
router.delete('/:id',
  authenticateToken,
  requireManager,
  validateParams(idParamSchema),
  async (req, res) => {
    try {
      // TODO: Implementar exclusão
      res.json({
        success: true,
        message: 'Conta a pagar excluída com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro interno do servidor'
      });
    }
  }
);

export default router; 