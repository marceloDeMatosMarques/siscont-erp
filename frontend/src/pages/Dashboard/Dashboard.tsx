import React from 'react';
import { useQuery } from 'react-query';
import { Helmet } from 'react-helmet-async';
import {
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  AlertTriangle,
  Calendar,
} from 'lucide-react';
import { useDashboardAPI } from '../../services/api';
import { formatCurrency, formatNumber } from '../../utils/index';
import StatCard from '../../components/Dashboard/StatCard';
import SalesChart from '../../components/Dashboard/SalesChart';
import FinancialChart from '../../components/Dashboard/FinancialChart';
import RecentOrders from '../../components/Dashboard/RecentOrders';
import LowStockAlert from '../../components/Dashboard/LowStockAlert';
import LoadingSpinner from '../../components/UI/LoadingSpinner';

const Dashboard: React.FC = () => {
  const { getStats, getSalesReport, getFinancialReport } = useDashboardAPI();

  const { data: stats, isLoading: statsLoading } = useQuery('dashboard-stats', getStats);
  const { data: salesReport, isLoading: salesLoading } = useQuery('sales-report', () => getSalesReport('month'));
  const { data: financialReport, isLoading: financialLoading } = useQuery('financial-report', () => getFinancialReport('month'));

  const isLoading = statsLoading || salesLoading || financialLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const statCards = [
    {
      title: 'Receita Mensal',
      value: formatCurrency((stats?.data as any)?.monthlyRevenue || 0),
      change: 0, // TODO: Implementar cálculo de mudança
      icon: DollarSign,
      color: 'green' as const,
    },
    {
      title: 'Pedidos Pendentes',
      value: formatNumber((stats?.data as any)?.pendingOrders || 0),
      change: 0, // TODO: Implementar cálculo de mudança
      icon: ShoppingCart,
      color: 'blue' as const,
    },
    {
      title: 'Produtos em Estoque',
      value: formatNumber((stats?.data as any)?.totalProducts || 0),
      change: 0, // TODO: Implementar cálculo de mudança
      icon: Package,
      color: 'purple' as const,
    },
    {
      title: 'Clientes Ativos',
      value: formatNumber((stats?.data as any)?.totalCustomers || 0),
      change: 0, // TODO: Implementar cálculo de mudança
      icon: Users,
      color: 'orange' as const,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Dashboard - SISCONT ERP</title>
        <meta name="description" content="Dashboard principal do sistema ERP" />
      </Helmet>

      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Visão geral do seu negócio
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((card, index) => (
            <StatCard key={index} {...card} />
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Vendas dos Últimos 12 Meses
              </h3>
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
            <SalesChart data={(salesReport?.data as any) || []} />
          </div>

          {/* Financial Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Fluxo de Caixa
              </h3>
              <DollarSign className="h-5 w-5 text-blue-500" />
            </div>
            <FinancialChart data={(financialReport?.data as any) || []} />
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Orders */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Pedidos Recentes
              </h3>
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
            <RecentOrders orders={[]} />
          </div>

          {/* Alerts */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Alertas
              </h3>
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
            </div>
            <LowStockAlert products={[]} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard; 