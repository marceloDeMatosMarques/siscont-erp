import React from 'react';
import { Helmet } from 'react-helmet-async';

const Orders: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Pedidos - SISCONT ERP</title>
        <meta name="description" content="Gerenciamento de pedidos" />
      </Helmet>

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Pedidos
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gerencie os pedidos de venda
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
          <p className="text-gray-600 dark:text-gray-400 text-center py-8">
            Gerenciamento de pedidos será implementado aqui
          </p>
        </div>
      </div>
    </>
  );
};

export default Orders; 