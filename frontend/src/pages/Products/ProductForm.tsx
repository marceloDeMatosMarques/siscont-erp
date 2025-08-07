import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Package, AlertTriangle } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '../../components/UI/Button';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { useProductsAPI } from '../../hooks/useProductsAPI';
import { useCategoriesAPI } from '../../hooks/useCategoriesAPI';
import { useTagsAPI } from '../../hooks/useTagsAPI';

// Schema de validação
const productSchema = z.object({
  code: z.string().min(1, 'Código é obrigatório').max(50, 'Código deve ter no máximo 50 caracteres'),
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(200, 'Nome deve ter no máximo 200 caracteres'),
  description: z.string().max(1000, 'Descrição deve ter no máximo 1000 caracteres').optional(),
  price: z.number().positive('Preço deve ser positivo'),
  cost: z.number().positive('Custo deve ser positivo'),
  stock: z.number().int().min(0, 'Estoque não pode ser negativo').default(0),
  minStock: z.number().int().min(0, 'Estoque mínimo não pode ser negativo').default(0),
  maxStock: z.number().int().positive('Estoque máximo deve ser positivo').optional(),
  categoryId: z.string().min(1, 'Categoria é obrigatória'),
  image: z.string().url('URL da imagem inválida').optional().or(z.literal('')),
  active: z.boolean().default(true),
  tagIds: z.array(z.string()).optional().default([]),
});

type ProductFormData = z.infer<typeof productSchema>;

const ProductForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    product,
    loading: productLoading,
    error: productError,
    fetchProduct,
    createProduct,
    updateProduct,
  } = useProductsAPI();

  const {
    categories,
    loading: categoriesLoading,
    fetchCategories,
  } = useCategoriesAPI();

  const {
    tags,
    loading: tagsLoading,
    fetchTags,
  } = useTagsAPI();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      code: '',
      name: '',
      description: '',
      price: 0,
      cost: 0,
      stock: 0,
      minStock: 0,
      maxStock: undefined,
      categoryId: '',
      image: '',
      active: true,
      tagIds: [],
    },
  });

  const watchedPrice = watch('price');
  const watchedCost = watch('cost');
  const watchedStock = watch('stock');
  const watchedMinStock = watch('minStock');

  // Calcular margem de lucro
  const profitMargin = watchedPrice > 0 && watchedCost > 0 
    ? ((watchedPrice - watchedCost) / watchedPrice) * 100 
    : 0;

  // Status do estoque
  const stockStatus = watchedStock <= 0 
    ? { status: 'out', color: 'text-red-600', bg: 'bg-red-50', icon: AlertTriangle, label: 'Sem estoque' }
    : watchedStock <= watchedMinStock 
    ? { status: 'low', color: 'text-yellow-600', bg: 'bg-yellow-50', icon: AlertTriangle, label: 'Estoque baixo' }
    : { status: 'ok', color: 'text-green-600', bg: 'bg-green-50', icon: Package, label: 'Estoque OK' };

  useEffect(() => {
    fetchCategories();
    fetchTags();
  }, [fetchCategories, fetchTags]);

  useEffect(() => {
    if (isEditing && id) {
      fetchProduct(id);
    }
  }, [isEditing, id, fetchProduct]);

  useEffect(() => {
    if (product && isEditing) {
      reset({
        code: product.code,
        name: product.name,
        description: product.description || '',
        price: product.price,
        cost: product.cost,
        stock: product.stock,
        minStock: product.minStock,
        maxStock: product.maxStock || undefined,
        categoryId: product.category.id,
        image: product.image || '',
        active: product.active,
        tagIds: product.tags?.map(tag => tag.id) || [],
      });
    }
  }, [product, isEditing, reset]);

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    
    try {
      if (isEditing && id) {
        await updateProduct(id, data);
      } else {
        await createProduct(data);
      }
      
      navigate('/products');
    } catch (error) {
      console.error('Erro ao salvar produto:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (productLoading || categoriesLoading || tagsLoading) {
    return <LoadingSpinner />;
  }

  if (productError) {
    return (
      <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
        <p className="text-red-600 dark:text-red-400">
          Erro ao carregar produto: {productError}
        </p>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{isEditing ? 'Editar Produto' : 'Novo Produto'} - SISCONT ERP</title>
        <meta name="description" content="Formulário de produto" />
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
                {isEditing ? 'Editar Produto' : 'Novo Produto'}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {isEditing ? 'Atualize as informações do produto' : 'Adicione um novo produto ao catálogo'}
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Coluna Principal */}
            <div className="lg:col-span-2 space-y-6">
              {/* Informações Básicas */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Informações Básicas
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Código *
                    </label>
                    <Controller
                      name="code"
                      control={control}
                      render={({ field }) => (
                        <input
                          {...field}
                          type="text"
                          className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                            errors.code ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                          placeholder="Ex: PROD001"
                        />
                      )}
                    />
                    {errors.code && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.code.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Categoria *
                    </label>
                    <Controller
                      name="categoryId"
                      control={control}
                      render={({ field }) => (
                        <select
                          {...field}
                          className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                            errors.categoryId ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                        >
                          <option value="">Selecione uma categoria</option>
                          {categories?.map((category) => (
                            <option key={category.id} value={category.id}>
                              {category.name}
                            </option>
                          ))}
                        </select>
                      )}
                    />
                    {errors.categoryId && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.categoryId.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Tags
                    </label>
                    <Controller
                      name="tagIds"
                      control={control}
                      render={({ field }) => (
                        <div className="space-y-2">
                          <div className="max-h-32 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-md p-2">
                            {tags?.map((tag) => (
                              <label key={tag.id} className="flex items-center space-x-2 p-1 hover:bg-gray-50 dark:hover:bg-gray-700 rounded">
                                <input
                                  type="checkbox"
                                  value={tag.id}
                                  checked={field.value?.includes(tag.id) || false}
                                  onChange={(e) => {
                                    const newValue = e.target.checked
                                      ? [...(field.value || []), tag.id]
                                      : field.value?.filter((id: string) => id !== tag.id) || [];
                                    field.onChange(newValue);
                                  }}
                                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                                />
                                <span className="text-sm text-gray-700 dark:text-gray-300">{tag.name}</span>
                                {tag.color && (
                                  <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: tag.color }}
                                  />
                                )}
                              </label>
                            ))}
                          </div>
                          {tags?.length === 0 && (
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              Nenhuma tag disponível
                            </p>
                          )}
                        </div>
                      )}
                    />
                    {errors.tagIds && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.tagIds.message}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Nome *
                    </label>
                    <Controller
                      name="name"
                      control={control}
                      render={({ field }) => (
                        <input
                          {...field}
                          type="text"
                          className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                            errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                          placeholder="Nome do produto"
                        />
                      )}
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Descrição
                    </label>
                    <Controller
                      name="description"
                      control={control}
                      render={({ field }) => (
                        <textarea
                          {...field}
                          rows={3}
                          className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                            errors.description ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                          placeholder="Descrição detalhada do produto"
                        />
                      )}
                    />
                    {errors.description && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.description.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      URL da Imagem
                    </label>
                    <Controller
                      name="image"
                      control={control}
                      render={({ field }) => (
                        <input
                          {...field}
                          type="url"
                          className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                            errors.image ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                          placeholder="https://exemplo.com/imagem.jpg"
                        />
                      )}
                    />
                    {errors.image && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.image.message}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center">
                    <Controller
                      name="active"
                      control={control}
                      render={({ field }) => (
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={field.value}
                            onChange={(e) => field.onChange(e.target.checked)}
                            onBlur={field.onBlur}
                            name={field.name}
                            ref={field.ref}
                            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                            Produto ativo
                          </span>
                        </label>
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Preços e Custos */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Preços e Custos
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Preço de Venda *
                    </label>
                    <Controller
                      name="price"
                      control={control}
                      render={({ field }) => (
                        <input
                          {...field}
                          type="number"
                          step="0.01"
                          min="0"
                          className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                            errors.price ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                          placeholder="0,00"
                        />
                      )}
                    />
                    {errors.price && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.price.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Custo *
                    </label>
                    <Controller
                      name="cost"
                      control={control}
                      render={({ field }) => (
                        <input
                          {...field}
                          type="number"
                          step="0.01"
                          min="0"
                          className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                            errors.cost ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                          placeholder="0,00"
                        />
                      )}
                    />
                    {errors.cost && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.cost.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Margem de Lucro */}
                <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Margem de Lucro:
                    </span>
                    <span className={`text-sm font-semibold ${
                      profitMargin > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      {profitMargin.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Controle de Estoque */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Controle de Estoque
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Estoque Atual
                    </label>
                    <Controller
                      name="stock"
                      control={control}
                      render={({ field }) => (
                        <input
                          {...field}
                          type="number"
                          min="0"
                          className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                            errors.stock ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                          placeholder="0"
                        />
                      )}
                    />
                    {errors.stock && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.stock.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Estoque Mínimo
                    </label>
                    <Controller
                      name="minStock"
                      control={control}
                      render={({ field }) => (
                        <input
                          {...field}
                          type="number"
                          min="0"
                          className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                            errors.minStock ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                          placeholder="0"
                        />
                      )}
                    />
                    {errors.minStock && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.minStock.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Estoque Máximo
                    </label>
                    <Controller
                      name="maxStock"
                      control={control}
                      render={({ field }) => (
                        <input
                          {...field}
                          type="number"
                          min="1"
                          className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                            errors.maxStock ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                          }`}
                          placeholder="Opcional"
                        />
                      )}
                    />
                    {errors.maxStock && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors.maxStock.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Status do Estoque */}
                <div className={`mt-4 p-3 rounded-md ${stockStatus.bg}`}>
                  <div className="flex items-center">
                    <stockStatus.icon className={`h-4 w-4 mr-2 ${stockStatus.color}`} />
                    <span className={`text-sm font-medium ${stockStatus.color}`}>
                      {stockStatus.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Ações */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Ações
                </h3>
                
                <div className="space-y-3">
                  <Button
                    type="submit"
                    disabled={isSubmitting || !isDirty}
                    className="w-full"
                  >
                    {isSubmitting ? (
                      <LoadingSpinner size="sm" />
                    ) : (
                      <Save className="mr-2 h-4 w-4" />
                    )}
                    {isEditing ? 'Atualizar Produto' : 'Criar Produto'}
                  </Button>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate('/products')}
                    className="w-full"
                  >
                    Cancelar
                  </Button>
                </div>
              </div>

              {/* Preview da Imagem */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Preview da Imagem
                </h3>
                
                <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                  {watch('image') ? (
                    <img
                      src={watch('image')}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-lg"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                        if (nextElement) {
                          nextElement.style.display = 'flex';
                        }
                      }}
                    />
                  ) : null}
                  <div className="hidden flex-col items-center justify-center text-gray-400">
                    <Package className="h-12 w-12 mb-2" />
                    <span className="text-sm">Sem imagem</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default ProductForm; 