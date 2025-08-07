import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { useAuth, useUI } from './store';
import { useAuthAPI } from './services/api';

// Layouts
import Layout from './components/Layout/Layout';
import AuthLayout from './components/Layout/AuthLayout';

// Pages
import Login from './pages/Auth/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Products from './pages/Products/Products';
import ProductForm from './pages/Products/ProductForm';
import ProductDetail from './pages/Products/ProductDetail';
import { Categories } from './pages/Categories/Categories';
import { CategoryForm } from './pages/Categories/CategoryForm';
import { CategoryDetail } from './pages/Categories/CategoryDetail';
import Customers from './pages/Customers/Customers';
import CustomerForm from './pages/Customers/CustomerForm';
import Suppliers from './pages/Suppliers/Suppliers';
import SupplierForm from './pages/Suppliers/SupplierForm';
import Movements from './pages/Movements/Movements';
import MovementForm from './pages/Movements/MovementForm';
import Orders from './pages/Orders/Orders';
import OrderForm from './pages/Orders/OrderForm';
import Payables from './pages/Payables/Payables';
import PayableForm from './pages/Payables/PayableForm';
import Receivables from './pages/Receivables/Receivables';
import ReceivableForm from './pages/Receivables/ReceivableForm';
import Reports from './pages/Reports/Reports';
import Users from './pages/Users/Users';
import UserForm from './pages/Users/UserForm';
import Profile from './pages/Profile/Profile';
import Settings from './pages/Settings/Settings';
import NotFound from './pages/NotFound/NotFound';

// Components
import ProtectedRoute from './components/Auth/ProtectedRoute';
import LoadingSpinner from './components/UI/LoadingSpinner';

const App: React.FC = () => {
  const { isAuthenticated, user, token } = useAuth();
  const { theme, setTheme } = useUI();
  const { verifyToken } = useAuthAPI();

  // Verificar token na inicialização
  useEffect(() => {
    const checkAuth = async () => {
      if (token && !isAuthenticated) {
        try {
          const response = await verifyToken();
          if (!response.success) {
            // Token inválido, limpar localStorage
            localStorage.removeItem('token');
          }
        } catch (error) {
          console.error('Erro ao verificar token:', error);
          localStorage.removeItem('token');
        }
      }
    };

    checkAuth();
  }, [token, isAuthenticated, verifyToken]);

  // Aplicar tema
  useEffect(() => {
    setTheme(theme);
  }, [theme, setTheme]);

  // Verificar tema do sistema
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [setTheme]);

  // Loading inicial
  if (token && !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <HelmetProvider>
      <div className="App">
        <Routes>
          {/* Rotas públicas */}
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <AuthLayout>
                  <Login />
                </AuthLayout>
              )
            }
          />

          {/* Rotas protegidas */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            
            {/* Produtos */}
            <Route path="products">
              <Route index element={<Products />} />
              <Route path="new" element={<ProductForm />} />
              <Route path=":id" element={<ProductDetail />} />
              <Route path=":id/edit" element={<ProductForm />} />
            </Route>

            {/* Categorias */}
            <Route path="categories">
              <Route index element={<Categories />} />
              <Route path="new" element={<CategoryForm />} />
              <Route path=":id" element={<CategoryDetail />} />
              <Route path=":id/edit" element={<CategoryForm />} />
            </Route>

            {/* Clientes */}
            <Route path="customers">
              <Route index element={<Customers />} />
              <Route path="new" element={<CustomerForm />} />
              <Route path=":id/edit" element={<CustomerForm />} />
            </Route>

            {/* Fornecedores */}
            <Route path="suppliers">
              <Route index element={<Suppliers />} />
              <Route path="new" element={<SupplierForm />} />
              <Route path=":id/edit" element={<SupplierForm />} />
            </Route>

            {/* Movimentações */}
            <Route path="movements">
              <Route index element={<Movements />} />
              <Route path="new" element={<MovementForm />} />
            </Route>

            {/* Pedidos */}
            <Route path="orders">
              <Route index element={<Orders />} />
              <Route path="new" element={<OrderForm />} />
              <Route path=":id/edit" element={<OrderForm />} />
            </Route>

            {/* Contas a Pagar */}
            <Route path="payables">
              <Route index element={<Payables />} />
              <Route path="new" element={<PayableForm />} />
              <Route path=":id/edit" element={<PayableForm />} />
            </Route>

            {/* Contas a Receber */}
            <Route path="receivables">
              <Route index element={<Receivables />} />
              <Route path="new" element={<ReceivableForm />} />
              <Route path=":id/edit" element={<ReceivableForm />} />
            </Route>

            {/* Relatórios */}
            <Route path="reports" element={<Reports />} />

            {/* Usuários (apenas admin) */}
            {user?.role === 'ADMIN' && (
              <Route path="users">
                <Route index element={<Users />} />
                <Route path="new" element={<UserForm />} />
                <Route path=":id/edit" element={<UserForm />} />
              </Route>
            )}

            {/* Perfil e Configurações */}
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Rota 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </HelmetProvider>
  );
};

export default App; 