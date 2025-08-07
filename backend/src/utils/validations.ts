import { z } from 'zod';
import { UserRole, MovementType, OrderStatus, PayableStatus, ReceivableStatus } from '@prisma/client';

// ========================================
// SCHEMAS DE USUÁRIO
// ========================================

export const createUserSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(100),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
  role: z.nativeEnum(UserRole).optional().default('USER'),
});

export const updateUserSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(100).optional(),
  email: z.string().email('Email inválido').optional(),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres').optional(),
  role: z.nativeEnum(UserRole).optional(),
  active: z.boolean().optional(),
  avatar: z.string().url('URL inválida').optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

// ========================================
// SCHEMAS DE CATEGORIA
// ========================================

export const createCategorySchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(100),
  description: z.string().max(500, 'Descrição deve ter no máximo 500 caracteres').optional(),
  parentId: z.string().cuid('ID da categoria pai inválido').optional(),
  sortOrder: z.number().int().min(0, 'Ordem deve ser um número inteiro não negativo').optional().default(0),
});

export const updateCategorySchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(100).optional(),
  description: z.string().max(500, 'Descrição deve ter no máximo 500 caracteres').optional(),
  active: z.boolean().optional(),
  parentId: z.string().cuid('ID da categoria pai inválido').optional(),
  sortOrder: z.number().int().min(0, 'Ordem deve ser um número inteiro não negativo').optional(),
});

// ========================================
// SCHEMAS DE TAG
// ========================================

export const createTagSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(50),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Cor deve ser um código hexadecimal válido').optional(),
});

export const updateTagSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(50).optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Cor deve ser um código hexadecimal válido').optional(),
  active: z.boolean().optional(),
});

// ========================================
// SCHEMAS DE PRODUTO
// ========================================

export const createProductSchema = z.object({
  code: z.string().min(1, 'Código é obrigatório').max(50),
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(200),
  description: z.string().max(1000, 'Descrição deve ter no máximo 1000 caracteres').optional(),
  price: z.number().positive('Preço deve ser positivo'),
  cost: z.number().positive('Custo deve ser positivo'),
  stock: z.number().int().min(0, 'Estoque não pode ser negativo').optional().default(0),
  minStock: z.number().int().min(0, 'Estoque mínimo não pode ser negativo').optional().default(0),
  maxStock: z.number().int().positive('Estoque máximo deve ser positivo').optional(),
  categoryId: z.string().cuid('ID da categoria inválido'),
  image: z.string().url('URL da imagem inválida').optional(),
  tagIds: z.array(z.string().cuid('ID da tag inválido')).optional(),
});

export const updateProductSchema = z.object({
  code: z.string().min(1, 'Código é obrigatório').max(50).optional(),
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(200).optional(),
  description: z.string().max(1000, 'Descrição deve ter no máximo 1000 caracteres').optional(),
  price: z.number().positive('Preço deve ser positivo').optional(),
  cost: z.number().positive('Custo deve ser positivo').optional(),
  stock: z.number().int().min(0, 'Estoque não pode ser negativo').optional(),
  minStock: z.number().int().min(0, 'Estoque mínimo não pode ser negativo').optional(),
  maxStock: z.number().int().positive('Estoque máximo deve ser positivo').optional(),
  categoryId: z.string().cuid('ID da categoria inválido').optional(),
  active: z.boolean().optional(),
  image: z.string().url('URL da imagem inválida').optional(),
  tagIds: z.array(z.string().cuid('ID da tag inválido')).optional(),
});

// ========================================
// SCHEMAS DE CLIENTE
// ========================================

export const createCustomerSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(200),
  email: z.string().email('Email inválido').optional(),
  phone: z.string().max(20, 'Telefone deve ter no máximo 20 caracteres').optional(),
  document: z.string().max(20, 'Documento deve ter no máximo 20 caracteres').optional(),
  address: z.string().max(300, 'Endereço deve ter no máximo 300 caracteres').optional(),
  city: z.string().max(100, 'Cidade deve ter no máximo 100 caracteres').optional(),
  state: z.string().max(2, 'Estado deve ter 2 caracteres').optional(),
  zipCode: z.string().max(10, 'CEP deve ter no máximo 10 caracteres').optional(),
});

export const updateCustomerSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(200).optional(),
  email: z.string().email('Email inválido').optional(),
  phone: z.string().max(20, 'Telefone deve ter no máximo 20 caracteres').optional(),
  document: z.string().max(20, 'Documento deve ter no máximo 20 caracteres').optional(),
  address: z.string().max(300, 'Endereço deve ter no máximo 300 caracteres').optional(),
  city: z.string().max(100, 'Cidade deve ter no máximo 100 caracteres').optional(),
  state: z.string().max(2, 'Estado deve ter 2 caracteres').optional(),
  zipCode: z.string().max(10, 'CEP deve ter no máximo 10 caracteres').optional(),
  active: z.boolean().optional(),
});

// ========================================
// SCHEMAS DE FORNECEDOR
// ========================================

export const createSupplierSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(200),
  email: z.string().email('Email inválido').optional(),
  phone: z.string().max(20, 'Telefone deve ter no máximo 20 caracteres').optional(),
  document: z.string().max(20, 'Documento deve ter no máximo 20 caracteres').optional(),
  address: z.string().max(300, 'Endereço deve ter no máximo 300 caracteres').optional(),
  city: z.string().max(100, 'Cidade deve ter no máximo 100 caracteres').optional(),
  state: z.string().max(2, 'Estado deve ter 2 caracteres').optional(),
  zipCode: z.string().max(10, 'CEP deve ter no máximo 10 caracteres').optional(),
});

export const updateSupplierSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(200).optional(),
  email: z.string().email('Email inválido').optional(),
  phone: z.string().max(20, 'Telefone deve ter no máximo 20 caracteres').optional(),
  document: z.string().max(20, 'Documento deve ter no máximo 20 caracteres').optional(),
  address: z.string().max(300, 'Endereço deve ter no máximo 300 caracteres').optional(),
  city: z.string().max(100, 'Cidade deve ter no máximo 100 caracteres').optional(),
  state: z.string().max(2, 'Estado deve ter 2 caracteres').optional(),
  zipCode: z.string().max(10, 'CEP deve ter no máximo 10 caracteres').optional(),
  active: z.boolean().optional(),
});

// ========================================
// SCHEMAS DE MOVIMENTAÇÃO
// ========================================

export const createMovementSchema = z.object({
  type: z.nativeEnum(MovementType),
  quantity: z.number().int().positive('Quantidade deve ser positiva'),
  productId: z.string().cuid('ID do produto inválido'),
  description: z.string().max(500, 'Descrição deve ter no máximo 500 caracteres').optional(),
  reference: z.string().max(100, 'Referência deve ter no máximo 100 caracteres').optional(),
});

export const updateMovementSchema = z.object({
  type: z.nativeEnum(MovementType).optional(),
  quantity: z.number().int().positive('Quantidade deve ser positiva').optional(),
  description: z.string().max(500, 'Descrição deve ter no máximo 500 caracteres').optional(),
  reference: z.string().max(100, 'Referência deve ter no máximo 100 caracteres').optional(),
});

// ========================================
// SCHEMAS DE PEDIDO
// ========================================

export const orderItemSchema = z.object({
  productId: z.string().cuid('ID do produto inválido'),
  quantity: z.number().int().positive('Quantidade deve ser positiva'),
  price: z.number().positive('Preço deve ser positivo'),
});

export const createOrderSchema = z.object({
  customerId: z.string().cuid('ID do cliente inválido'),
  items: z.array(orderItemSchema).min(1, 'Pedido deve ter pelo menos um item'),
  discount: z.number().min(0, 'Desconto não pode ser negativo').optional().default(0),
  notes: z.string().max(1000, 'Observações devem ter no máximo 1000 caracteres').optional(),
});

export const updateOrderSchema = z.object({
  customerId: z.string().cuid('ID do cliente inválido').optional(),
  status: z.nativeEnum(OrderStatus).optional(),
  discount: z.number().min(0, 'Desconto não pode ser negativo').optional(),
  notes: z.string().max(1000, 'Observações devem ter no máximo 1000 caracteres').optional(),
});

// ========================================
// SCHEMAS DE CONTAS A PAGAR
// ========================================

export const createPayableSchema = z.object({
  description: z.string().min(2, 'Descrição deve ter pelo menos 2 caracteres').max(200),
  amount: z.number().positive('Valor deve ser positivo'),
  dueDate: z.string().datetime('Data de vencimento inválida'),
  supplierId: z.string().cuid('ID do fornecedor inválido').optional(),
  category: z.string().max(100, 'Categoria deve ter no máximo 100 caracteres').optional(),
  notes: z.string().max(1000, 'Observações devem ter no máximo 1000 caracteres').optional(),
});

export const updatePayableSchema = z.object({
  description: z.string().min(2, 'Descrição deve ter pelo menos 2 caracteres').max(200).optional(),
  amount: z.number().positive('Valor deve ser positivo').optional(),
  dueDate: z.string().datetime('Data de vencimento inválida').optional(),
  status: z.nativeEnum(PayableStatus).optional(),
  supplierId: z.string().cuid('ID do fornecedor inválido').optional(),
  category: z.string().max(100, 'Categoria deve ter no máximo 100 caracteres').optional(),
  notes: z.string().max(1000, 'Observações devem ter no máximo 1000 caracteres').optional(),
});

// ========================================
// SCHEMAS DE CONTAS A RECEBER
// ========================================

export const createReceivableSchema = z.object({
  description: z.string().min(2, 'Descrição deve ter pelo menos 2 caracteres').max(200),
  amount: z.number().positive('Valor deve ser positivo'),
  dueDate: z.string().datetime('Data de vencimento inválida'),
  customerId: z.string().cuid('ID do cliente inválido').optional(),
  category: z.string().max(100, 'Categoria deve ter no máximo 100 caracteres').optional(),
  notes: z.string().max(1000, 'Observações devem ter no máximo 1000 caracteres').optional(),
});

export const updateReceivableSchema = z.object({
  description: z.string().min(2, 'Descrição deve ter pelo menos 2 caracteres').max(200).optional(),
  amount: z.number().positive('Valor deve ser positivo').optional(),
  dueDate: z.string().datetime('Data de vencimento inválida').optional(),
  status: z.nativeEnum(ReceivableStatus).optional(),
  customerId: z.string().cuid('ID do cliente inválido').optional(),
  category: z.string().max(100, 'Categoria deve ter no máximo 100 caracteres').optional(),
  notes: z.string().max(1000, 'Observações devem ter no máximo 1000 caracteres').optional(),
});

// ========================================
// SCHEMAS DE PAGINAÇÃO E FILTROS
// ========================================

export const paginationSchema = z.object({
  page: z.number().int().positive().optional().default(1),
  limit: z.number().int().positive().max(100).optional().default(10),
  search: z.string().max(100).optional(),
  sortBy: z.string().max(50).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export const productFiltersSchema = paginationSchema.extend({
  categoryId: z.string().cuid().optional(),
  active: z.boolean().optional(),
  minPrice: z.number().positive().optional(),
  maxPrice: z.number().positive().optional(),
  lowStock: z.boolean().optional(),
  tagIds: z.array(z.string().cuid()).optional(),
});

export const orderFiltersSchema = paginationSchema.extend({
  customerId: z.string().cuid().optional(),
  status: z.nativeEnum(OrderStatus).optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
});

export const payableFiltersSchema = paginationSchema.extend({
  supplierId: z.string().cuid().optional(),
  status: z.nativeEnum(PayableStatus).optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
});

export const receivableFiltersSchema = paginationSchema.extend({
  customerId: z.string().cuid().optional(),
  status: z.nativeEnum(ReceivableStatus).optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
});

// ========================================
// SCHEMAS DE ID
// ========================================

export const idParamSchema = z.object({
  id: z.string().cuid('ID inválido'),
});

// ========================================
// TIPOS INFERIDOS
// ========================================

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;

export type CreateTagInput = z.infer<typeof createTagSchema>;
export type UpdateTagInput = z.infer<typeof updateTagSchema>;

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;

export type CreateCustomerInput = z.infer<typeof createCustomerSchema>;
export type UpdateCustomerInput = z.infer<typeof updateCustomerSchema>;

export type CreateSupplierInput = z.infer<typeof createSupplierSchema>;
export type UpdateSupplierInput = z.infer<typeof updateSupplierSchema>;

export type CreateMovementInput = z.infer<typeof createMovementSchema>;
export type UpdateMovementInput = z.infer<typeof updateMovementSchema>;

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type UpdateOrderInput = z.infer<typeof updateOrderSchema>;

export type CreatePayableInput = z.infer<typeof createPayableSchema>;
export type UpdatePayableInput = z.infer<typeof updatePayableSchema>;

export type CreateReceivableInput = z.infer<typeof createReceivableSchema>;
export type UpdateReceivableInput = z.infer<typeof updateReceivableSchema>;

export type PaginationInput = z.infer<typeof paginationSchema>;
export type ProductFiltersInput = z.infer<typeof productFiltersSchema>;
export type OrderFiltersInput = z.infer<typeof orderFiltersSchema>;
export type PayableFiltersInput = z.infer<typeof payableFiltersSchema>;
export type ReceivableFiltersInput = z.infer<typeof receivableFiltersSchema>; 