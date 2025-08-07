import { useState, useCallback } from 'react';
import { apiService } from '../services/api';

export interface Tag {
  id: string;
  name: string;
  color?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTagData {
  name: string;
  color?: string;
}

export interface UpdateTagData {
  name?: string;
  color?: string;
  active?: boolean;
}

export const useTagsAPI = () => {
  const [tags, setTags] = useState<Tag[]>([]);
  const [tag, setTag] = useState<Tag | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTags = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.get<Tag[]>('/tags');
      if (response.success && response.data) {
        setTags(response.data);
        return response.data;
      }
      throw new Error('Erro ao carregar tags');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar tags');
      console.error('Erro ao buscar tags:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTag = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.get<Tag>(`/tags/${id}`);
      if (response.success && response.data) {
        setTag(response.data);
        return response.data;
      }
      throw new Error('Erro ao carregar tag');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar tag');
      console.error('Erro ao buscar tag:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createTag = useCallback(async (data: CreateTagData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.post<Tag>('/tags', data);
      if (response.success && response.data) {
        setTags(prev => [...prev, response.data!]);
        return response.data;
      }
      throw new Error('Erro ao criar tag');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao criar tag');
      console.error('Erro ao criar tag:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateTag = useCallback(async (id: string, data: UpdateTagData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.put<Tag>(`/tags/${id}`, data);
      if (response.success && response.data) {
        setTags(prev => prev.map(tag => tag.id === id ? response.data! : tag));
        setTag(response.data);
        return response.data;
      }
      throw new Error('Erro ao atualizar tag');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao atualizar tag');
      console.error('Erro ao atualizar tag:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteTag = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiService.delete(`/tags/${id}`);
      if (response.success) {
        setTags(prev => prev.filter(tag => tag.id !== id));
        if (tag?.id === id) {
          setTag(null);
        }
        return response.data;
      }
      throw new Error('Erro ao excluir tag');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao excluir tag');
      console.error('Erro ao excluir tag:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [tag?.id]);

  return {
    tags,
    tag,
    loading,
    error,
    fetchTags,
    fetchTag,
    createTag,
    updateTag,
    deleteTag,
  };
}; 