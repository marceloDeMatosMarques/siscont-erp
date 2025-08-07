import React from 'react';
import { Helmet } from 'react-helmet-async';

const Customers: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Clientes - SISCONT ERP</title>
        <meta name="description" content="Gerenciamento de clientes" />
      </Helmet>

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Clientes
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gerencie seus clientes
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
          <p className="text-gray-600 dark:text-gray-400 text-center py-8">
            Gerenciamento de clientes será implementado aqui
          </p>
        </div>
      </div>
    </>
  );
};

export default Customers; 