import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '../../components/UI/Button';

const NotFound: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Página não encontrada - SISCONT ERP</title>
        <meta name="description" content="Página não encontrada" />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
        <div className="max-w-md w-full text-center">
          <div className="text-6xl mb-4">😵</div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Página não encontrada
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            A página que você está procurando não existe ou foi movida.
          </p>
          
          <div className="space-y-4">
            <Button asChild className="w-full">
              <Link to="/dashboard">
                <Home className="mr-2 h-4 w-4" />
                Ir para o Dashboard
              </Link>
            </Button>
            
            <Button variant="outline" asChild className="w-full">
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound; 