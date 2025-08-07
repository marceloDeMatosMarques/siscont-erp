import { UserRole, MovementType, OrderStatus, PayableStatus, ReceivableStatus } from '@prisma/client';

// ========================================
// TIPOS DE USUÁRIO
// ========================================

export interface IUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICreateUser {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface IUpdateUser {
  name?: string;
  email?: string;
  password?: string;
  role?: UserRole;
  active?: boolean;
  avatar?: string;
}

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface ILoginResponse {
  user: IUser;
  token: string;
}

// ========================================
// TIPOS DE CATEGORIA
// ========================================

export interface ICategory {
  id: string;
  name: string;
  description?: string;
  active: boolean;
  parentId?: string;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  parent?: ICategory;
  children?: ICategory[];
}

export interface ICreateCategory {
  name: string;
  description?: string;
  parentId?: string;
  sortOrder?: number;
}

export interface IUpdateCategory {
  name?: string;
  description?: string;
  active?: boolean;
  parentId?: string;
  sortOrder?: number;
}

// ========================================
// TIPOS DE TAG
// ========================================

export interface ITag {
  id: string;
  name: string;
  color?: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICreateTag {
  name: string;
  color?: string;
}

export interface IUpdateTag {
  name?: string;
  color?: string;
  active?: boolean;
}

// ========================================
// TIPOS DE PRODUTO
// ========================================

export interface IProduct {
  id: string;
  code: string;
  name: string;
  description?: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  maxStock?: number;
  categoryId: string;
  active: boolean;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  category?: ICategory;
  tags?: ITag[];
}

export interface ICreateProduct {
  code: string;
  name: string;
  description?: string;
  price: number;
  cost: number;
  stock?: number;
  minStock?: number;
  maxStock?: number;
  categoryId: string;
  image?: string;
  tagIds?: string[];
}

export interface IUpdateProduct {
  code?: string;
  name?: string;
  description?: string;
  price?: number;
  cost?: number;
  stock?: number;
  minStock?: number;
  maxStock?: number;
  categoryId?: string;
  active?: boolean;
  image?: string;
  tagIds?: string[];
}

// ========================================
// TIPOS DE CLIENTE
// ========================================

export interface ICustomer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  document?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
}

export interface ICreateCustomer {
  name: string;
  email?: string;
  phone?: string;
  document?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

export interface IUpdateCustomer {
  name?: string;
  email?: string;
  phone?: string;
  document?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  active?: boolean;
}

// ========================================
// TIPOS DE FORNECEDOR
// ========================================

export interface ISupplier {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  document?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
}

export interface ICreateSupplier {
  name: string;
  email?: string;
  phone?: string;
  document?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

export interface IUpdateSupplier {
  name?: string;
  email?: string;
  phone?: string;
  document?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  active?: boolean;
}

// ========================================
// TIPOS DE MOVIMENTAÇÃO
// ========================================

export interface IMovement {
  id: string;
  type: MovementType;
  quantity: number;
  productId: string;
  description?: string;
  reference?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  product?: IProduct;
}

export interface ICreateMovement {
  type: MovementType;
  quantity: number;
  productId: string;
  description?: string;
  reference?: string;
}

export interface IUpdateMovement {
  type?: MovementType;
  quantity?: number;
  description?: string;
  reference?: string;
}

// ========================================
// TIPOS DE PEDIDO
// ========================================

export interface IOrderItem {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  total: number;
  product?: IProduct;
}

export interface IOrder {
  id: string;
  number: string;
  customerId: string;
  status: OrderStatus;
  total: number;
  discount: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  customer?: ICustomer;
  items?: IOrderItem[];
}

export interface ICreateOrder {
  customerId: string;
  items: Array<{
    productId: string;
    quantity: number;
    price: number;
  }>;
  discount?: number;
  notes?: string;
}

export interface IUpdateOrder {
  customerId?: string;
  status?: OrderStatus;
  discount?: number;
  notes?: string;
}

// ========================================
// TIPOS DE CONTAS A PAGAR
// ========================================

export interface IPayable {
  id: string;
  description: string;
  amount: number;
  dueDate: Date;
  status: PayableStatus;
  supplierId?: string;
  category?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  supplier?: ISupplier;
}

export interface ICreatePayable {
  description: string;
  amount: number;
  dueDate: Date;
  supplierId?: string;
  category?: string;
  notes?: string;
}

export interface IUpdatePayable {
  description?: string;
  amount?: number;
  dueDate?: Date;
  status?: PayableStatus;
  supplierId?: string;
  category?: string;
  notes?: string;
}

// ========================================
// TIPOS DE CONTAS A RECEBER
// ========================================

export interface IReceivable {
  id: string;
  description: string;
  amount: number;
  dueDate: Date;
  status: ReceivableStatus;
  customerId?: string;
  category?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  customer?: ICustomer;
}

export interface ICreateReceivable {
  description: string;
  amount: number;
  dueDate: Date;
  customerId?: string;
  category?: string;
  notes?: string;
}

export interface IUpdateReceivable {
  description?: string;
  amount?: number;
  dueDate?: Date;
  status?: ReceivableStatus;
  customerId?: string;
  category?: string;
  notes?: string;
}

// ========================================
// TIPOS DE AUDITORIA
// ========================================

export interface IAuditLog {
  id: string;
  userId: string;
  action: string;
  table: string;
  recordId: string;
  oldValues?: any;
  newValues?: any;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
  user?: IUser;
}

// ========================================
// TIPOS DE PAGINAÇÃO
// ========================================

export interface IPaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface IPaginationResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// ========================================
// TIPOS DE DASHBOARD
// ========================================

export interface IDashboardStats {
  totalProducts: number;
  lowStockProducts: number;
  totalCustomers: number;
  totalSuppliers: number;
  totalOrders: number;
  pendingOrders: number;
  totalPayables: number;
  overduePayables: number;
  totalReceivables: number;
  overdueReceivables: number;
  monthlyRevenue: number;
  monthlyExpenses: number;
}

export interface IChartData {
  labels: string[];
  datasets: Array<{
    label: string;
    data: number[];
    backgroundColor?: string;
    borderColor?: string;
  }>;
}

// ========================================
// TIPOS DE RELATÓRIOS
// ========================================

export interface ISalesReport {
  period: string;
  totalSales: number;
  totalOrders: number;
  averageOrderValue: number;
  topProducts: Array<{
    product: IProduct;
    quantity: number;
    revenue: number;
  }>;
  topCustomers: Array<{
    customer: ICustomer;
    orders: number;
    revenue: number;
  }>;
}

export interface IFinancialReport {
  period: string;
  revenue: number;
  expenses: number;
  profit: number;
  profitMargin: number;
  receivables: number;
  payables: number;
  cashFlow: number;
}

// ========================================
// TIPOS DE NOTIFICAÇÕES
// ========================================

export interface INotification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

// ========================================
// TIPOS DE API RESPONSE
// ========================================

export interface IApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  pagination?: IPaginationResponse<T>['pagination'];
}

// ========================================
// TIPOS DE FILTROS
// ========================================

export interface IProductFilters extends IPaginationParams {
  categoryId?: string;
  active?: boolean;
  minPrice?: number;
  maxPrice?: number;
  lowStock?: boolean;
  tagIds?: string[];
}

export interface IOrderFilters extends IPaginationParams {
  customerId?: string;
  status?: OrderStatus;
  startDate?: Date;
  endDate?: Date;
}

export interface IPayableFilters extends IPaginationParams {
  supplierId?: string;
  status?: PayableStatus;
  startDate?: Date;
  endDate?: Date;
}

export interface IReceivableFilters extends IPaginationParams {
  customerId?: string;
  status?: ReceivableStatus;
  startDate?: Date;
  endDate?: Date;
} 