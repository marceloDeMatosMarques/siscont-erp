import winston from 'winston';
import path from 'path';
import fs from 'fs';

// Criar diretório de logs se não existir
const logDir = path.join(process.cwd(), 'logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// Formato personalizado para logs
const logFormat = winston.format.combine(
  winston.format.timestamp({
    format: 'YYYY-MM-DD HH:mm:ss',
  }),
  winston.format.errors({ stack: true }),
  winston.format.json(),
  winston.format.printf(({ timestamp, level, message, stack, ...meta }) => {
    let log = `${timestamp} [${level.toUpperCase()}]: ${message}`;
    
    if (Object.keys(meta).length > 0) {
      log += ` ${JSON.stringify(meta)}`;
    }
    
    if (stack) {
      log += `\n${stack}`;
    }
    
    return log;
  })
);

// Configuração dos transportes
const transports = [
  // Console para desenvolvimento
  new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.simple()
    ),
  }),
  
  // Arquivo para todos os logs
  new winston.transports.File({
    filename: path.join(logDir, 'app.log'),
    format: logFormat,
    maxsize: 5242880, // 5MB
    maxFiles: 5,
  }),
  
  // Arquivo separado para erros
  new winston.transports.File({
    filename: path.join(logDir, 'error.log'),
    level: 'error',
    format: logFormat,
    maxsize: 5242880, // 5MB
    maxFiles: 5,
  }),
  
  // Arquivo separado para logs de segurança
  new winston.transports.File({
    filename: path.join(logDir, 'security.log'),
    format: logFormat,
    maxsize: 5242880, // 5MB
    maxFiles: 5,
  }),
];

// Criar logger principal
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: logFormat,
  transports,
  exitOnError: false,
});

// Logger específico para segurança
const securityLogger = winston.createLogger({
  level: 'info',
  format: logFormat,
  transports: [
    new winston.transports.File({
      filename: path.join(logDir, 'security.log'),
      format: logFormat,
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
  ],
});

// Logger específico para auditoria
const auditLogger = winston.createLogger({
  level: 'info',
  format: logFormat,
  transports: [
    new winston.transports.File({
      filename: path.join(logDir, 'audit.log'),
      format: logFormat,
      maxsize: 5242880, // 5MB
      maxFiles: 10,
    }),
  ],
});

// Funções de log personalizadas
export const logInfo = (message: string, meta?: any) => {
  logger.info(message, meta);
};

export const logError = (message: string, error?: any, meta?: any) => {
  logger.error(message, { error: error?.message || error, stack: error?.stack, ...meta });
};

export const logWarn = (message: string, meta?: any) => {
  logger.warn(message, meta);
};

export const logDebug = (message: string, meta?: any) => {
  logger.debug(message, meta);
};

// Logs de segurança
export const logSecurityEvent = (event: string, details: any) => {
  securityLogger.info(`SECURITY: ${event}`, details);
};

export const logLoginAttempt = (email: string, success: boolean, ip: string, userAgent?: string) => {
  securityLogger.info('LOGIN_ATTEMPT', {
    email,
    success,
    ip,
    userAgent,
    timestamp: new Date().toISOString(),
  });
};

export const logUnauthorizedAccess = (path: string, ip: string, userAgent?: string) => {
  securityLogger.warn('UNAUTHORIZED_ACCESS', {
    path,
    ip,
    userAgent,
    timestamp: new Date().toISOString(),
  });
};

export const logSuspiciousActivity = (activity: string, details: any) => {
  securityLogger.error('SUSPICIOUS_ACTIVITY', {
    activity,
    ...details,
    timestamp: new Date().toISOString(),
  });
};

// Logs de auditoria
export const logAuditEvent = (action: string, userId: string, resource: string, details?: any) => {
  auditLogger.info('AUDIT', {
    action,
    userId,
    resource,
    ...details,
    timestamp: new Date().toISOString(),
  });
};

export const logDataAccess = (userId: string, resource: string, action: string, details?: any) => {
  auditLogger.info('DATA_ACCESS', {
    userId,
    resource,
    action,
    ...details,
    timestamp: new Date().toISOString(),
  });
};

export const logDataModification = (
  userId: string, 
  resource: string, 
  action: string, 
  oldValues?: any, 
  newValues?: any
) => {
  auditLogger.info('DATA_MODIFICATION', {
    userId,
    resource,
    action,
    oldValues,
    newValues,
    timestamp: new Date().toISOString(),
  });
};

// Logs de performance
export const logPerformance = (operation: string, duration: number, details?: any) => {
  logger.info('PERFORMANCE', {
    operation,
    duration: `${duration}ms`,
    ...details,
    timestamp: new Date().toISOString(),
  });
};

// Logs de API
export const logApiRequest = (method: string, path: string, statusCode: number, duration: number, userId?: string) => {
  logger.info('API_REQUEST', {
    method,
    path,
    statusCode,
    duration: `${duration}ms`,
    userId,
    timestamp: new Date().toISOString(),
  });
};

export const logApiError = (method: string, path: string, error: any, userId?: string) => {
  logger.error('API_ERROR', {
    method,
    path,
    error: error?.message || error,
    stack: error?.stack,
    userId,
    timestamp: new Date().toISOString(),
  });
};

// Logs de banco de dados
export const logDatabaseQuery = (query: string, duration: number, success: boolean) => {
  logger.debug('DATABASE_QUERY', {
    query,
    duration: `${duration}ms`,
    success,
    timestamp: new Date().toISOString(),
  });
};

export const logDatabaseError = (query: string, error: any) => {
  logger.error('DATABASE_ERROR', {
    query,
    error: error?.message || error,
    stack: error?.stack,
    timestamp: new Date().toISOString(),
  });
};

// Middleware para logging de requisições
export const requestLogger = (req: any, res: any, next: any) => {
  const start = Date.now();
  
  // Log da requisição
  logInfo('REQUEST_STARTED', {
    method: req.method,
    path: req.path,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    userId: req.user?.id,
  });

  // Interceptar o final da resposta
  res.on('finish', () => {
    const duration = Date.now() - start;
    
    logApiRequest(
      req.method,
      req.path,
      res.statusCode,
      duration,
      req.user?.id
    );
  });

  next();
};

// Função para limpar logs antigos
export const cleanupOldLogs = () => {
  const retentionDays = parseInt(process.env.LOG_RETENTION_DAYS || '30');
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);

  const logFiles = [
    'app.log',
    'error.log',
    'security.log',
    'audit.log',
  ];

  logFiles.forEach(filename => {
    const filePath = path.join(logDir, filename);
    if (fs.existsSync(filePath)) {
      const stats = fs.statSync(filePath);
      if (stats.mtime < cutoffDate) {
        fs.unlinkSync(filePath);
        logInfo(`Log file deleted: ${filename}`);
      }
    }
  });
};

// Exportar logger principal
export default logger; 