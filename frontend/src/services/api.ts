import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

import { ApiResponse } from '../types';

// Configuração base do Axios
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor para adicionar token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor para tratamento de erros
    this.api.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error) => {
        if (error.response?.status === 401) {
          // Token expirado ou inválido
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Métodos genéricos para requisições
  async get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.get<ApiResponse<T>>(url, config);
      return response.data;
    } catch (error: any) {
      return this.handleError(error);
    }
  }

  async post<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.post<ApiResponse<T>>(url, data, config);
      return response.data;
    } catch (error: any) {
      return this.handleError(error);
    }
  }

  async put<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.put<ApiResponse<T>>(url, data, config);
      return response.data;
    } catch (error: any) {
      return this.handleError(error);
    }
  }

  async delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.delete<ApiResponse<T>>(url, config);
      return response.data;
    } catch (error: any) {
      return this.handleError(error);
    }
  }

  async patch<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.patch<ApiResponse<T>>(url, data, config);
      return response.data;
    } catch (error: any) {
      return this.handleError(error);
    }
  }

  private handleError(error: unknown): ApiResponse {
    const axiosError = error as any;
    if (axiosError.response) {
      // Erro do servidor
      return {
        success: false,
        error: axiosError.response.data?.message || 'Erro interno do servidor',
        errors: axiosError.response.data?.errors,
      };
    } else if (axiosError.request) {
      // Erro de rede
      return {
        success: false,
        error: 'Erro de conexão. Verifique sua internet.',
      };
    } else {
      // Erro geral
      return {
        success: false,
        error: axiosError.message || 'Erro desconhecido',
      };
    }
  }
}

// Instância única do serviço
export const apiService = new ApiService();

// Hooks personalizados para diferentes módulos
export const useAuthAPI = () => {
  const login = async (email: string, password: string) => {
    return apiService.post('/auth/login', { email, password });
  };

  const register = async (userData: unknown) => {
    return apiService.post('/auth/register', userData);
  };

  const verifyToken = async () => {
    return apiService.get('/auth/verify');
  };

  const refreshToken = async () => {
    return apiService.post('/auth/refresh');
  };

  const logout = async () => {
    return apiService.post('/auth/logout');
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    return apiService.post('/auth/change-password', { currentPassword, newPassword });
  };

  return {
    login,
    register,
    verifyToken,
    refreshToken,
    logout,
    changePassword,
  };
};

export const useProductsAPI = () => {
  const getProducts = async (filters?: unknown) => {
    return apiService.get('/products', { params: filters });
  };

  const getProduct = async (id: string) => {
    return apiService.get(`/products/${id}`);
  };

  const createProduct = async (productData: unknown) => {
    return apiService.post('/products', productData);
  };

  const updateProduct = async (id: string, productData: unknown) => {
    return apiService.put(`/products/${id}`, productData);
  };

  const deleteProduct = async (id: string) => {
    return apiService.delete(`/products/${id}`);
  };

  const getLowStockProducts = async () => {
    return apiService.get('/products/low-stock/list');
  };

  const getProductStats = async () => {
    return apiService.get('/products/stats/summary');
  };

  return {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    getLowStockProducts,
    getProductStats,
  };
};

export const useCategoriesAPI = () => {
  const getCategories = async () => {
    return apiService.get('/categories');
  };

  const getCategory = async (id: string) => {
    return apiService.get(`/categories/${id}`);
  };

  const createCategory = async (categoryData: any) => {
    return apiService.post('/categories', categoryData);
  };

  const updateCategory = async (id: string, categoryData: any) => {
    return apiService.put(`/categories/${id}`, categoryData);
  };

  const deleteCategory = async (id: string) => {
    return apiService.delete(`/categories/${id}`);
  };

  return {
    getCategories,
    getCategory,
    createCategory,
    updateCategory,
    deleteCategory,
  };
};

export const useCustomersAPI = () => {
  const getCustomers = async (filters?: any) => {
    return apiService.get('/customers', { params: filters });
  };

  const getCustomer = async (id: string) => {
    return apiService.get(`/customers/${id}`);
  };

  const createCustomer = async (customerData: any) => {
    return apiService.post('/customers', customerData);
  };

  const updateCustomer = async (id: string, customerData: any) => {
    return apiService.put(`/customers/${id}`, customerData);
  };

  const deleteCustomer = async (id: string) => {
    return apiService.delete(`/customers/${id}`);
  };

  return {
    getCustomers,
    getCustomer,
    createCustomer,
    updateCustomer,
    deleteCustomer,
  };
};

export const useSuppliersAPI = () => {
  const getSuppliers = async (filters?: any) => {
    return apiService.get('/suppliers', { params: filters });
  };

  const getSupplier = async (id: string) => {
    return apiService.get(`/suppliers/${id}`);
  };

  const createSupplier = async (supplierData: any) => {
    return apiService.post('/suppliers', supplierData);
  };

  const updateSupplier = async (id: string, supplierData: any) => {
    return apiService.put(`/suppliers/${id}`, supplierData);
  };

  const deleteSupplier = async (id: string) => {
    return apiService.delete(`/suppliers/${id}`);
  };

  return {
    getSuppliers,
    getSupplier,
    createSupplier,
    updateSupplier,
    deleteSupplier,
  };
};

export const useMovementsAPI = () => {
  const getMovements = async (filters?: any) => {
    return apiService.get('/movements', { params: filters });
  };

  const createMovement = async (movementData: any) => {
    return apiService.post('/movements', movementData);
  };

  return {
    getMovements,
    createMovement,
  };
};

export const useOrdersAPI = () => {
  const getOrders = async (filters?: any) => {
    return apiService.get('/orders', { params: filters });
  };

  const getOrder = async (id: string) => {
    return apiService.get(`/orders/${id}`);
  };

  const createOrder = async (orderData: any) => {
    return apiService.post('/orders', orderData);
  };

  const updateOrder = async (id: string, orderData: any) => {
    return apiService.put(`/orders/${id}`, orderData);
  };

  const deleteOrder = async (id: string) => {
    return apiService.delete(`/orders/${id}`);
  };

  return {
    getOrders,
    getOrder,
    createOrder,
    updateOrder,
    deleteOrder,
  };
};

export const usePayablesAPI = () => {
  const getPayables = async (filters?: any) => {
    return apiService.get('/payables', { params: filters });
  };

  const getPayable = async (id: string) => {
    return apiService.get(`/payables/${id}`);
  };

  const createPayable = async (payableData: any) => {
    return apiService.post('/payables', payableData);
  };

  const updatePayable = async (id: string, payableData: any) => {
    return apiService.put(`/payables/${id}`, payableData);
  };

  const deletePayable = async (id: string) => {
    return apiService.delete(`/payables/${id}`);
  };

  return {
    getPayables,
    getPayable,
    createPayable,
    updatePayable,
    deletePayable,
  };
};

export const useReceivablesAPI = () => {
  const getReceivables = async (filters?: any) => {
    return apiService.get('/receivables', { params: filters });
  };

  const getReceivable = async (id: string) => {
    return apiService.get(`/receivables/${id}`);
  };

  const createReceivable = async (receivableData: any) => {
    return apiService.post('/receivables', receivableData);
  };

  const updateReceivable = async (id: string, receivableData: any) => {
    return apiService.put(`/receivables/${id}`, receivableData);
  };

  const deleteReceivable = async (id: string) => {
    return apiService.delete(`/receivables/${id}`);
  };

  return {
    getReceivables,
    getReceivable,
    createReceivable,
    updateReceivable,
    deleteReceivable,
  };
};

export const useDashboardAPI = () => {
  const getStats = async () => {
    return apiService.get('/dashboard/stats');
  };

  const getSalesReport = async (period: string) => {
    return apiService.get('/dashboard/sales-report', { params: { period } });
  };

  const getFinancialReport = async (period: string) => {
    return apiService.get('/dashboard/financial-report', { params: { period } });
  };

  return {
    getStats,
    getSalesReport,
    getFinancialReport,
  };
};

export const useReportsAPI = () => {
  const getSalesReport = async (filters?: any) => {
    return apiService.get('/reports/sales', { params: filters });
  };

  const getFinancialReport = async (filters?: any) => {
    return apiService.get('/reports/financial', { params: filters });
  };

  const getInventoryReport = async (filters?: any) => {
    return apiService.get('/reports/inventory', { params: filters });
  };

  const exportReport = async (type: string, filters?: any) => {
    return apiService.get(`/reports/export/${type}`, { 
      params: filters,
      responseType: 'blob'
    });
  };

  return {
    getSalesReport,
    getFinancialReport,
    getInventoryReport,
    exportReport,
  };
}; 