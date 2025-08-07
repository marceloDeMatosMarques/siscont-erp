import React from 'react';

interface Order {
  id: string;
  customer: string;
  total: number;
  status: string;
  date: string;
}

interface RecentOrdersProps {
  orders: Order[];
}

const RecentOrders: React.FC<RecentOrdersProps> = ({ orders: _orders }) => {
  return (
    <div className="h-64 flex items-center justify-center">
      <p className="text-gray-500 dark:text-gray-400">
        Lista de pedidos recentes será implementada aqui
      </p>
    </div>
  );
};

export default RecentOrders; 