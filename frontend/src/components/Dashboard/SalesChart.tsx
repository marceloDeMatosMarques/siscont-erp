import React from 'react';

interface SalesData {
  date: string;
  sales: number;
}

interface SalesChartProps {
  data: SalesData[];
}

const SalesChart: React.FC<SalesChartProps> = ({ data: _data }) => {
  return (
    <div className="h-64 flex items-center justify-center">
      <p className="text-gray-500 dark:text-gray-400">
        Gráfico de vendas será implementado aqui
      </p>
    </div>
  );
};

export default SalesChart; 