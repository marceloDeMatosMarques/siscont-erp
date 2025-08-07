import { useState, useCallback } from 'react';
import { apiService } from '../services/api';

interface Product {
  id: string;
  code: string;
  name: string;
  description?: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  maxStock?: number;
  active: boolean;
  image?: string;
  category: {
    id: string;
    name: string;
  };
  tags?: Array<{
    id: string;
    name: string;
    color?: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

interface ProductFilters {
  search?: string;
  categoryId?: string;
  active?: boolean;
  minPrice?: number;
  maxPrice?: number;
  lowStock?: boolean;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

interface PaginationResponse<T> {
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

interface CreateProductData {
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

interface UpdateProductData {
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

export const useProductsAPI = () => {
  const [products, setProducts] = useState<PaginationResponse<Product> | null>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async (filters: ProductFilters = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, value.toString());
        }
      });

      const response = await apiService.get<PaginationResponse<Product>>(`/products?${params.toString()}`);
      if (response.success && response.data) {
        setProducts(response.data);
        return response.data;
      }
      throw new Error('Erro ao carregar produtos');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar produtos');
      console.error('Erro ao buscar produtos:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProduct = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.get<Product>(`/products/${id}`);
      if (response.success && response.data) {
        setProduct(response.data);
        return response.data;
      }
      throw new Error('Produto não encontrado');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar produto');
      console.error('Erro ao buscar produto:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createProduct = useCallback(async (data: CreateProductData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.post<Product>('/products', data);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error('Erro ao criar produto');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao criar produto');
      console.error('Erro ao criar produto:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProduct = useCallback(async (id: string, data: UpdateProductData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.put<Product>(`/products/${id}`, data);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error('Erro ao atualizar produto');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao atualizar produto');
      console.error('Erro ao atualizar produto:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteProduct = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.delete(`/products/${id}`);
      if (!response.success) {
        throw new Error('Erro ao excluir produto');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao excluir produto');
      console.error('Erro ao excluir produto:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchLowStockProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.get<Product[]>('/products/low-stock/list');
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error('Erro ao carregar produtos com estoque baixo');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar produtos com estoque baixo');
      console.error('Erro ao buscar produtos com estoque baixo:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProductStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.get('/products/stats/summary');
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error('Erro ao carregar estatísticas');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar estatísticas');
      console.error('Erro ao buscar estatísticas:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProductsByCategory = useCallback(async (categoryId: string, page = 1, limit = 10) => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
      });

      const response = await apiService.get<PaginationResponse<Product>>(`/products/category/${categoryId}?${params.toString()}`);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error('Erro ao carregar produtos da categoria');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar produtos da categoria');
      console.error('Erro ao buscar produtos por categoria:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    products,
    product,
    loading,
    error,
    fetchProducts,
    fetchProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    fetchLowStockProducts,
    fetchProductStats,
    fetchProductsByCategory,
  };
}; 