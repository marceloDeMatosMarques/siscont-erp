import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Package, DollarSign, AlertTriangle, Calendar, Tag } from 'lucide-react';
import Button from '../../components/UI/Button';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { useProductsAPI } from '../../hooks/useProductsAPI';
import { formatCurrency, formatDate } from '../../utils/index';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    product,
    loading,
    error,
    fetchProduct,
    deleteProduct,
  } = useProductsAPI();

  useEffect(() => {
    if (id) {
      fetchProduct(id);
    }
  }, [id, fetchProduct]);

  const handleDelete = async () => {
    if (!product || !window.confirm('Tem certeza que deseja excluir este produto?')) {
      return;
    }

    try {
      await deleteProduct(product.id);
      navigate('/products');
    } catch (error) {
      console.error('Erro ao excluir produto:', error);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !product) {
    return (
      <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
        <p className="text-red-600 dark:text-red-400">
          Erro ao carregar produto: {error || 'Produto não encontrado'}
        </p>
      </div>
    );
  }

  // Calcular margem de lucro
  const profitMargin = product.price > 0 && product.cost > 0 
    ? ((product.price - product.cost) / product.price) * 100 
    : 0;

  // Status do estoque
  const stockStatus = product.stock <= 0 
    ? { status: 'out', color: 'text-red-600', bg: 'bg-red-50', icon: AlertTriangle, label: 'Sem estoque' }
    : product.stock <= product.minStock 
    ? { status: 'low', color: 'text-yellow-600', bg: 'bg-yellow-50', icon: AlertTriangle, label: 'Estoque baixo' }
    : { status: 'ok', color: 'text-green-600', bg: 'bg-green-50', icon: Package, label: 'Estoque OK' };

  const StockIcon = stockStatus.icon;

  return (
    <>
      <Helmet>
        <title>{product.name} - SISCONT ERP</title>
        <meta name="description" content={`Detalhes do produto ${product.name}`} />
      </Helmet>

      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/products')}
              className="p-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {product.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Código: {product.code}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button asChild>
              <Link to={`/products/${product.id}/edit`}>
                <Edit className="mr-2 h-4 w-4" />
                Editar
              </Link>
            </Button>
            <Button
              variant="outline"
              onClick={handleDelete}
              className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Excluir
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Informações Principais */}
          <div className="lg:col-span-2 space-y-6">
            {/* Imagem e Informações Básicas */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Imagem */}
                <div className="flex-shrink-0">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-48 h-48 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-48 h-48 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center">
                      <Package className="h-16 w-16 text-gray-400" />
                    </div>
                  )}
                </div>

                {/* Informações */}
                <div className="flex-1 space-y-4">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {product.name}
                    </h2>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                      <span className="flex items-center">
                        <Tag className="h-4 w-4 mr-1" />
                        {product.category.name}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        Criado em {formatDate(product.createdAt)}
                      </span>
                    </div>
                  </div>

                  {product.description && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Descrição
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {product.description}
                      </p>
                    </div>
                  )}

                  {/* Status */}
                  <div className="flex items-center space-x-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      product.active 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}>
                      {product.active ? 'Ativo' : 'Inativo'}
                    </span>
                    
                    <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stockStatus.bg} ${stockStatus.color}`}>
                      <StockIcon className="h-3 w-3 mr-1" />
                      {stockStatus.label}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Preços e Custos */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Informações Financeiras
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Preço de Venda
                    </label>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {formatCurrency(product.price)}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Custo
                    </label>
                    <div className="text-lg text-gray-900 dark:text-white">
                      {formatCurrency(product.cost)}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Margem de Lucro
                    </label>
                    <div className={`text-2xl font-bold ${
                      profitMargin > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      {profitMargin.toFixed(2)}%
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Lucro Unitário
                    </label>
                    <div className={`text-lg ${
                      (product.price - product.cost) > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      {formatCurrency(product.price - product.cost)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Controle de Estoque */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Controle de Estoque
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Estoque Atual
                  </label>
                  <div className="flex items-center">
                    <StockIcon className={`h-5 w-5 mr-2 ${stockStatus.color}`} />
                    <span className={`text-2xl font-bold ${stockStatus.color}`}>
                      {product.stock} un
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Estoque Mínimo
                  </label>
                  <div className="text-lg text-gray-900 dark:text-white">
                    {product.minStock} un
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Estoque Máximo
                  </label>
                  <div className="text-lg text-gray-900 dark:text-white">
                    {product.maxStock ? `${product.maxStock} un` : 'Não definido'}
                  </div>
                </div>
              </div>

              {/* Barra de Progresso do Estoque */}
              {product.maxStock && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Nível de Estoque
                  </label>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        product.stock <= product.minStock 
                          ? 'bg-red-500' 
                          : product.stock >= product.maxStock * 0.8 
                          ? 'bg-yellow-500' 
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min((product.stock / product.maxStock) * 100, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                    <span>0</span>
                    <span>{product.maxStock}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Informações Gerais */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Informações Gerais
              </h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Código
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white font-medium">
                    {product.code}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Categoria
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {product.category.name}
                  </p>
                </div>

                {product.tags && product.tags.length > 0 && (
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Tags
                    </label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {product.tags.map((tag) => (
                        <span
                          key={tag.id}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                          style={tag.color ? { backgroundColor: tag.color + '20', color: tag.color } : {}}
                        >
                          <Tag className="h-3 w-3 mr-1" />
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </label>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    product.active 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  }`}>
                    {product.active ? 'Ativo' : 'Inativo'}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Criado em
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {formatDate(product.createdAt, 'dd/MM/yyyy HH:mm')}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Última atualização
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {formatDate(product.updatedAt, 'dd/MM/yyyy HH:mm')}
                  </p>
                </div>
              </div>
            </div>

            {/* Ações Rápidas */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Ações Rápidas
              </h3>
              
              <div className="space-y-3">
                <Button asChild className="w-full">
                  <Link to={`/products/${product.id}/edit`}>
                    <Edit className="mr-2 h-4 w-4" />
                    Editar Produto
                  </Link>
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => navigate('/movements/new', { state: { productId: product.id } })}
                  className="w-full"
                >
                  <Package className="mr-2 h-4 w-4" />
                  Nova Movimentação
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => navigate('/orders/new', { state: { productId: product.id } })}
                  className="w-full"
                >
                  <DollarSign className="mr-2 h-4 w-4" />
                  Novo Pedido
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail; 