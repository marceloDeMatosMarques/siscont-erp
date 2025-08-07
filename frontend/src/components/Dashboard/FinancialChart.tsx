import React from 'react';

interface FinancialData {
  month: string;
  revenue: number;
  expenses: number;
}

interface FinancialChartProps {
  data: FinancialData[];
}

const FinancialChart: React.FC<FinancialChartProps> = ({ data: _data }) => {
  return (
    <div className="h-64 flex items-center justify-center">
      <p className="text-gray-500 dark:text-gray-400">
        Gráfico financeiro será implementado aqui
      </p>
    </div>
  );
};

export default FinancialChart; 