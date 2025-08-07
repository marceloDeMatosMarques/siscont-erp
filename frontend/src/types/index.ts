// Tipos baseados no backend
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'FINANCIAL' | 'SALES' | 'USER';
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  description?: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  categoryId: string;
  category: Category;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  document: string;
  createdAt: string;
  updatedAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  document: string;
  createdAt: string;
  updatedAt: string;
}

export interface Movement {
  id: string;
  productId: string;
  product: Product;
  type: 'ENTRY' | 'EXIT' | 'ADJUSTMENT';
  quantity: number;
  reason: string;
  userId: string;
  user: User;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  customerId: string;
  customer: Customer;
  items: OrderItem[];
  total: number;
  discount: number;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'DELIVERED';
  userId: string;
  user: User;
  createdAt: string;
  updatedAt: string;
}

export interface Payable {
  id: string;
  supplierId: string;
  supplier: Supplier;
  description: string;
  amount: number;
  dueDate: string;
  status: 'PENDING' | 'PAID' | 'OVERDUE';
  paymentDate?: string;
  userId: string;
  user: User;
  createdAt: string;
  updatedAt: string;
}

export interface Receivable {
  id: string;
  customerId: string;
  customer: Customer;
  description: string;
  amount: number;
  dueDate: string;
  status: 'PENDING' | 'PAID' | 'OVERDUE';
  paymentDate?: string;
  userId: string;
  user: User;
  createdAt: string;
  updatedAt: string;
}

// Tipos para paginação
export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginationResponse<T> {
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

// Tipos para filtros
export interface ProductFilters extends PaginationParams {
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  lowStock?: boolean;
}

export interface OrderFilters extends PaginationParams {
  status?: string;
  customerId?: string;
  startDate?: string;
  endDate?: string;
}

export interface PayableFilters extends PaginationParams {
  status?: string;
  supplierId?: string;
  startDate?: string;
  endDate?: string;
}

export interface ReceivableFilters extends PaginationParams {
  status?: string;
  customerId?: string;
  startDate?: string;
  endDate?: string;
}

// Tipos para dashboard
export interface DashboardStats {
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
  profitMargin: number;
}

export interface ChartData {
  label: string;
  value: number;
  color?: string;
}

export interface SalesReport {
  period: string;
  totalSales: number;
  totalOrders: number;
  averageOrderValue: number;
  topProducts: ChartData[];
  salesByCategory: ChartData[];
  salesByCustomer: ChartData[];
}

export interface FinancialReport {
  period: string;
  revenue: number;
  expenses: number;
  profit: number;
  profitMargin: number;
  receivables: number;
  payables: number;
  cashFlow: ChartData[];
}

// Tipos para formulários
export interface LoginForm {
  email: string;
  password: string;
}

export interface CreateProductForm {
  code: string;
  name: string;
  description?: string;
  price: number;
  cost: number;
  minStock: number;
  categoryId: string;
}

export interface CreateOrderForm {
  customerId: string;
  items: {
    productId: string;
    quantity: number;
    unitPrice: number;
  }[];
  discount: number;
}

export interface CreatePayableForm {
  supplierId: string;
  description: string;
  amount: number;
  dueDate: string;
}

export interface CreateReceivableForm {
  customerId: string;
  description: string;
  amount: number;
  dueDate: string;
}

// Tipos para notificações
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  timestamp?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// Tipos para estado global
export interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  notifications: Notification[];
  sidebarCollapsed: boolean;
  theme: 'light' | 'dark';
}

// Tipos para API responses
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
}

// Tipos para tabelas
export interface TableColumn<T = any> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: T) => React.ReactNode;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

export interface TableProps<T = any> {
  data: T[];
  columns: TableColumn<T>[];
  loading?: boolean;
  pagination?: PaginationResponse<T>;
  onPageChange?: (page: number) => void;
  onSort?: (key: keyof T, order: 'asc' | 'desc') => void;
  onRowClick?: (row: T) => void;
  selectable?: boolean;
  onSelectionChange?: (selectedRows: T[]) => void;
}

// Tipos para modais
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  closeOnOverlayClick?: boolean;
  showCloseButton?: boolean;
}

// Tipos para breadcrumbs
export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

// Tipos para navegação
export interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
  children?: NavItem[];
  roles?: string[];
}

// Tipos para permissões
export interface Permission {
  resource: string;
  actions: string[];
}

export interface Role {
  name: string;
  permissions: Permission[];
}

// Tipos para configurações
export interface AppConfig {
  apiUrl: string;
  appName: string;
  version: string;
  environment: 'development' | 'production' | 'test';
  features: {
    darkMode: boolean;
    notifications: boolean;
    analytics: boolean;
    pwa: boolean;
  };
} 