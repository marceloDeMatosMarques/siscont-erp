import { useState, useCallback } from 'react';
import { apiService } from '../services/api';

interface Category {
  id: string;
  name: string;
  description?: string;
  active: boolean;
  parentId?: string;
  sortOrder: number;
  parent?: Category;
  children?: Category[];
  createdAt: string;
  updatedAt: string;
}

interface CreateCategoryData {
  name: string;
  description?: string;
  parentId?: string;
  sortOrder?: number;
}

interface UpdateCategoryData {
  name?: string;
  description?: string;
  active?: boolean;
  parentId?: string;
  sortOrder?: number;
}

export const useCategoriesAPI = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.get<Category[]>('/categories');
      if (response.success && response.data) {
        setCategories(response.data);
        return response.data;
      }
      throw new Error('Erro ao carregar categorias');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar categorias');
      console.error('Erro ao buscar categorias:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCategory = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.get<Category>(`/categories/${id}`);
      if (response.success && response.data) {
        setCategory(response.data);
        return response.data;
      }
      throw new Error('Categoria não encontrada');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar categoria');
      console.error('Erro ao buscar categoria:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createCategory = useCallback(async (data: CreateCategoryData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.post<Category>('/categories', data);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error('Erro ao criar categoria');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao criar categoria');
      console.error('Erro ao criar categoria:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCategory = useCallback(async (id: string, data: UpdateCategoryData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.put<Category>(`/categories/${id}`, data);
      if (response.success && response.data) {
        return response.data;
      }
      throw new Error('Erro ao atualizar categoria');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao atualizar categoria');
      console.error('Erro ao atualizar categoria:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteCategory = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.delete(`/categories/${id}`);
      if (!response.success) {
        throw new Error('Erro ao excluir categoria');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao excluir categoria');
      console.error('Erro ao excluir categoria:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    categories,
    category,
    loading,
    error,
    fetchCategories,
    fetchCategory,
    createCategory,
    updateCategory,
    deleteCategory,
  };
}; 