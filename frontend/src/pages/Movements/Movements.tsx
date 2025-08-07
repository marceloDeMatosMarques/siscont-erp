import React from 'react';
import { Helmet } from 'react-helmet-async';

const Movements: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Movimentações - SISCONT ERP</title>
        <meta name="description" content="Controle de movimentações de estoque" />
      </Helmet>

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Movimentações
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Controle de movimentações de estoque
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
          <p className="text-gray-600 dark:text-gray-400 text-center py-8">
            Controle de movimentações será implementado aqui
          </p>
        </div>
      </div>
    </>
  );
};

export default Movements; 