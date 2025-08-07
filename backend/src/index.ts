import express from 'express';
import dotenv from 'dotenv';
import compression from 'compression';
import { PrismaClient } from '@prisma/client';

// Importar middlewares
import { corsMiddleware, helmetConfig, generalRateLimit, speedLimiter } from './middlewares/security';
import { requestLogger } from './utils/logger';
import { logInfo, logError } from './utils/logger';

// Importar rotas
import authRoutes from './routes/auth';
import userRoutes from './routes/users';
import categoryRoutes from './routes/categories';
import productRoutes from './routes/products';
import customerRoutes from './routes/customers';
import supplierRoutes from './routes/suppliers';
import movementRoutes from './routes/movements';
import orderRoutes from './routes/orders';
import payableRoutes from './routes/payables';
import receivableRoutes from './routes/receivables';
import dashboardRoutes from './routes/dashboard';
import reportRoutes from './routes/reports';
import tagRoutes from './routes/tags';

// Carregar variáveis de ambiente
dotenv.config();

// Criar instância do Express
const app = express();
const prisma = new PrismaClient();

// Configurações básicas
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Middlewares de segurança
app.use(helmetConfig);
app.use(corsMiddleware);
app.use(generalRateLimit);
app.use(speedLimiter);

// Middlewares de compressão e parsing
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Middleware de logging
app.use(requestLogger);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'SISCONT ERP API está funcionando',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
    version: '1.0.0',
  });
});

// Rota de informações da API
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'SISCONT ERP API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      users: '/api/users',
      categories: '/api/categories',
      products: '/api/products',
      customers: '/api/customers',
      suppliers: '/api/suppliers',
      movements: '/api/movements',
      orders: '/api/orders',
      payables: '/api/payables',
      receivables: '/api/receivables',
      dashboard: '/api/dashboard',
      reports: '/api/reports',
      tags: '/api/tags',
    },
  });
});

// Rotas da API
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/movements', movementRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payables', payableRoutes);
app.use('/api/receivables', receivableRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/tags', tagRoutes);

// Middleware de tratamento de erros 404
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Rota não encontrada',
    path: req.originalUrl,
  });
});

// Middleware de tratamento de erros global
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  logError('Erro não tratado', error, {
    method: req.method,
    path: req.path,
    userId: req.user?.id,
  });

  // Em produção, não enviar detalhes do erro
  const isProduction = NODE_ENV === 'production';
  
  res.status(error.status || 500).json({
    success: false,
    error: isProduction ? 'Erro interno do servidor' : error.message,
    ...(isProduction ? {} : { stack: error.stack }),
  });
});

// Função para iniciar o servidor
const startServer = async () => {
  try {
    // Testar conexão com o banco
    await prisma.$connect();
    logInfo('Conexão com banco de dados estabelecida');

    // Iniciar servidor
    app.listen(PORT, () => {
      logInfo(`Servidor iniciado na porta ${PORT}`, {
        environment: NODE_ENV,
        port: PORT,
        timestamp: new Date().toISOString(),
      });
      
      console.log(`🚀 SISCONT ERP API rodando na porta ${PORT}`);
      console.log(`📊 Ambiente: ${NODE_ENV}`);
      console.log(`🔗 Health check: http://localhost:${PORT}/health`);
      console.log(`📚 Documentação: http://localhost:${PORT}/api`);
    });
  } catch (error) {
    logError('Erro ao iniciar servidor', error);
    console.error('❌ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
};

// Função para encerrar o servidor graciosamente
const gracefulShutdown = async (signal: string) => {
  logInfo(`Recebido sinal ${signal}, encerrando servidor...`);
  
  try {
    await prisma.$disconnect();
    logInfo('Conexão com banco de dados fechada');
    
    process.exit(0);
  } catch (error) {
    logError('Erro ao encerrar servidor', error);
    process.exit(1);
  }
};

// Capturar sinais de encerramento
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Capturar erros não tratados
process.on('uncaughtException', (error) => {
  logError('Exceção não capturada', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  logError('Promise rejeitada não tratada', reason, { promise });
  process.exit(1);
});

// Iniciar servidor
startServer();

export default app; 