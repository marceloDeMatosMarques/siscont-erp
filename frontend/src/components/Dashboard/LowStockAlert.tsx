import React from 'react';

interface Product {
  id: string;
  name: string;
  stock: number;
  minStock: number;
}

interface LowStockAlertProps {
  products: Product[];
}

const LowStockAlert: React.FC<LowStockAlertProps> = ({ products: _products }) => {
  return (
    <div className="h-64 flex items-center justify-center">
      <p className="text-gray-500 dark:text-gray-400">
        Alertas de estoque baixo serão implementados aqui
      </p>
    </div>
  );
};

export default LowStockAlert; 