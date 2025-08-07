import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { QueryClient, QueryClientProvider } from 'react-query';
import { ReactQueryDevtools } from 'react-query/devtools';
import { ErrorBoundary } from 'react-error-boundary';
import App from './App';
import './index.css';

// Configuração do React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutos
      cacheTime: 10 * 60 * 1000, // 10 minutos
    },
    mutations: {
      retry: 1,
    },
  },
});

// Componente de erro
const ErrorFallback = ({ error, resetErrorBoundary }: { error: Error; resetErrorBoundary: () => void }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-soft p-6 text-center">
        <div className="text-6xl mb-4">😵</div>
        <h1 className="text-xl font-semibold text-gray-900 mb-2">
          Ops! Algo deu errado
        </h1>
        <p className="text-gray-600 mb-4">
          Ocorreu um erro inesperado. Tente recarregar a página.
        </p>
        <div className="space-y-2">
          <button
            onClick={resetErrorBoundary}
            className="btn btn-primary w-full"
          >
            Tentar novamente
          </button>
          <button
            onClick={() => window.location.reload()}
            className="btn btn-outline w-full"
          >
            Recarregar página
          </button>
        </div>
        {import.meta.env.DEV && (
          <details className="mt-4 text-left">
            <summary className="cursor-pointer text-sm text-gray-500">
              Detalhes do erro (desenvolvimento)
            </summary>
            <pre className="mt-2 text-xs text-red-600 bg-red-50 p-2 rounded overflow-auto">
              {error.message}
              {error.stack}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
};

// Função para log de erros
const logError = (error: Error, errorInfo: React.ErrorInfo) => {
  console.error('Erro capturado pelo ErrorBoundary:', error, errorInfo);
  
  // Aqui você pode enviar o erro para um serviço de monitoramento
  // como Sentry, LogRocket, etc.
  if (import.meta.env.PROD) {
    // Exemplo: Sentry.captureException(error, { extra: errorInfo });
  }
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={logError}
      onReset={() => {
        // Limpar qualquer estado que possa ter causado o erro
        window.location.href = '/';
      }}
    >
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#10B981',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#EF4444',
                  secondary: '#fff',
                },
              },
            }}
          />
          {import.meta.env.DEV && <ReactQueryDevtools />}
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  </React.StrictMode>
); 