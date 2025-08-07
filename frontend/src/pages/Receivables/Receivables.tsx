import React from 'react';
import { Helmet } from 'react-helmet-async';

const Receivables: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Contas a Receber - SISCONT ERP</title>
        <meta name="description" content="Gerenciamento de contas a receber" />
      </Helmet>

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Contas a Receber
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gerencie suas contas a receber
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
          <p className="text-gray-600 dark:text-gray-400 text-center py-8">
            Gerenciamento de contas a receber será implementado aqui
          </p>
        </div>
      </div>
    </>
  );
};

export default Receivables; 