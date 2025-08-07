import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth, useUI, usePermissions } from '../../store';
import {
  Home,
  Package,
  Tag,
  Users,
  Truck,
  BarChart3,
  ShoppingCart,
  FileText,
  CreditCard,
  DollarSign,
  Settings,
  User,

  X,
  ChevronDown,
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const { sidebarCollapsed, toggleSidebar } = useUI();
  const { user } = useAuth();
  const { isAdmin, isManager, isFinancial, isSales } = usePermissions();
  const location = useLocation();

  const navigation = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: Home,
      current: location.pathname === '/dashboard',
    },
    {
      name: 'Estoque',
      icon: Package,
      current: location.pathname.startsWith('/products') || 
               location.pathname.startsWith('/categories') || 
               location.pathname.startsWith('/movements'),
      children: [
        {
          name: 'Produtos',
          href: '/products',
          icon: Package,
          current: location.pathname.startsWith('/products'),
        },
        {
          name: 'Categorias',
          href: '/categories',
          icon: Tag,
          current: location.pathname.startsWith('/categories'),
        },
        {
          name: 'Movimentações',
          href: '/movements',
          icon: BarChart3,
          current: location.pathname.startsWith('/movements'),
        },
      ],
    },
    {
      name: 'Cadastros',
      icon: Users,
      current: location.pathname.startsWith('/customers') || 
               location.pathname.startsWith('/suppliers'),
      children: [
        {
          name: 'Clientes',
          href: '/customers',
          icon: Users,
          current: location.pathname.startsWith('/customers'),
        },
        {
          name: 'Fornecedores',
          href: '/suppliers',
          icon: Truck,
          current: location.pathname.startsWith('/suppliers'),
        },
      ],
    },
    {
      name: 'Vendas',
      href: '/orders',
      icon: ShoppingCart,
      current: location.pathname.startsWith('/orders'),
      show: isSales || isManager || isAdmin,
    },
    {
      name: 'Financeiro',
      icon: DollarSign,
      current: location.pathname.startsWith('/payables') || 
               location.pathname.startsWith('/receivables'),
      show: isFinancial || isManager || isAdmin,
      children: [
        {
          name: 'Contas a Pagar',
          href: '/payables',
          icon: CreditCard,
          current: location.pathname.startsWith('/payables'),
        },
        {
          name: 'Contas a Receber',
          href: '/receivables',
          icon: FileText,
          current: location.pathname.startsWith('/receivables'),
        },
      ],
    },
    {
      name: 'Relatórios',
      href: '/reports',
      icon: BarChart3,
      current: location.pathname.startsWith('/reports'),
    },
    {
      name: 'Usuários',
      href: '/users',
      icon: User,
      current: location.pathname.startsWith('/users'),
      show: isAdmin,
    },
  ];

  const [openMenus, setOpenMenus] = React.useState<string[]>([]);

  const toggleMenu = (menuName: string) => {
    setOpenMenus(prev => 
      prev.includes(menuName) 
        ? prev.filter(name => name !== menuName)
        : [...prev, menuName]
    );
  };

  const NavItem: React.FC<{ item: any }> = ({ item }) => {
    if (item.show === false) return null;

    if (item.children) {
      const isOpen = openMenus.includes(item.name);
      
      return (
        <div>
          <button
            onClick={() => toggleMenu(item.name)}
            className={`group flex w-full items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
              item.current
                ? 'bg-primary-100 text-primary-900 dark:bg-primary-900 dark:text-primary-100'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
            }`}
          >
            <item.icon
              className={`mr-3 h-5 w-5 flex-shrink-0 ${
                item.current
                  ? 'text-primary-500'
                  : 'text-gray-400 group-hover:text-gray-500 dark:text-gray-400 dark:group-hover:text-gray-300'
              }`}
            />
            <span className="flex-1 text-left">{item.name}</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          
          {isOpen && (
            <div className="ml-4 mt-1 space-y-1">
              {item.children.map((child: any) => (
                <NavLink
                  key={child.name}
                  to={child.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                    child.current
                      ? 'bg-primary-50 text-primary-700 dark:bg-primary-800 dark:text-primary-200'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white'
                  }`}
                >
                  <child.icon
                    className={`mr-3 h-4 w-4 flex-shrink-0 ${
                      child.current
                        ? 'text-primary-500'
                        : 'text-gray-400 group-hover:text-gray-500 dark:text-gray-400 dark:group-hover:text-gray-300'
                    }`}
                  />
                  {child.name}
                </NavLink>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <NavLink
        to={item.href}
        className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
          item.current
            ? 'bg-primary-100 text-primary-900 dark:bg-primary-900 dark:text-primary-100'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
        }`}
      >
        <item.icon
          className={`mr-3 h-5 w-5 flex-shrink-0 ${
            item.current
              ? 'text-primary-500'
              : 'text-gray-400 group-hover:text-gray-500 dark:text-gray-400 dark:group-hover:text-gray-300'
          }`}
        />
        {item.name}
      </NavLink>
    );
  };

  return (
    <>
      {/* Mobile sidebar backdrop */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${
          sidebarCollapsed ? 'hidden' : 'block'
        }`}
        onClick={toggleSidebar}
      >
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" />
      </div>

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 lg:flex-shrink-0 ${
          sidebarCollapsed ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-16 items-center justify-between px-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-primary-600 dark:text-primary-400">
                  SISCONT
                </h1>
              </div>
            </div>
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* User info */}
          <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                  <User className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                </div>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {user?.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {user?.role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}
          </nav>

          {/* Footer */}
          <div className="flex-shrink-0 px-2 py-4 border-t border-gray-200 dark:border-gray-700">
            <NavLink
              to="/settings"
              className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
            >
              <Settings className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500 dark:text-gray-400 dark:group-hover:text-gray-300" />
              Configurações
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar; 