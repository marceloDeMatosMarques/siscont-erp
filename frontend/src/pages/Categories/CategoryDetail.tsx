import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Tag, Calendar, CheckCircle, XCircle } from 'lucide-react';
import Button from '../../components/UI/Button';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { useCategoriesAPI } from '../../hooks/useCategoriesAPI';
import { formatDate } from '../../utils';

export const CategoryDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    category,
    loading,
    error,
    fetchCategory,
  } = useCategoriesAPI();

  useEffect(() => {
    if (id) {
      fetchCategory(id);
    }
  }, [id, fetchCategory]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !category) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/categories')}
            className="p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Categoria não encontrada</h1>
            <p className="text-gray-600">A categoria solicitada não foi encontrada</p>
          </div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-red-800">{error || 'Categoria não encontrada'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/categories')}
            className="p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{category.name}</h1>
            <p className="text-gray-600">Detalhes da categoria</p>
          </div>
        </div>
        <Link to={`/categories/${category.id}/edit`}>
          <Button>
            <Edit className="w-4 h-4 mr-2" />
            Editar
          </Button>
        </Link>
      </div>

      {/* Category Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                <Tag className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{category.name}</h2>
                <div className="flex items-center mt-1">
                  {category.active ? (
                    <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm font-medium ${
                    category.active ? 'text-green-700' : 'text-red-700'
                  }`}>
                    {category.active ? 'Ativo' : 'Inativo'}
                  </span>
                </div>
              </div>
            </div>

            {category.description && (
              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Descrição</h3>
                <p className="text-gray-900 bg-gray-50 rounded-md p-3">
                  {category.description}
                </p>
              </div>
            )}

            {/* Hierarquia */}
            <div className="mt-4 space-y-3">
              {category.parent && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Categoria Pai</h3>
                  <div className="flex items-center space-x-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      {category.parent.name}
                    </span>
                    <Link to={`/categories/${category.parent.id}`} className="text-blue-600 hover:text-blue-800 text-sm">
                      Ver categoria pai
                    </Link>
                  </div>
                </div>
              )}

              {category.children && category.children.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Subcategorias ({category.children.length})</h3>
                  <div className="space-y-2">
                    {category.children.map((child) => (
                      <div key={child.id} className="flex items-center justify-between">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-green-100 text-green-800">
                          {child.name}
                        </span>
                        <Link to={`/categories/${child.id}`} className="text-green-600 hover:text-green-800 text-sm">
                          Ver subcategoria
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Products Count (placeholder for future implementation) */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Produtos nesta categoria</h3>
            <div className="text-center py-8">
              <Tag className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="text-gray-500">Funcionalidade de contagem de produtos será implementada</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Timestamps */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informações do Sistema</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Criada em</p>
                  <p className="text-sm text-gray-900">{formatDate(category.createdAt)}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Atualizada em</p>
                  <p className="text-sm text-gray-900">{formatDate(category.updatedAt)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h3>
            <div className="space-y-3">
              <Link to={`/categories/${category.id}/edit`} className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Edit className="w-4 h-4 mr-2" />
                  Editar Categoria
                </Button>
              </Link>
              <Link to="/products" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Tag className="w-4 h-4 mr-2" />
                  Ver Produtos
                </Button>
              </Link>
              <Link to="/categories" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar à Lista
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 