# 🔧 Configuração do Ambiente - SISCONT ERP

## 📋 Passo a Passo para Configurar o .env

### 1. **Gerar Chave JWT Secreta**
```bash
cd backend
node generate-jwt-secret.js
```

### 2. **Criar o arquivo .env**
Copie o conteúdo abaixo e salve como `backend/.env`:

```env
# Configurações do Banco de Dados
# ⚠️ IMPORTANTE: Altere username, password e nome do banco conforme sua instalação
DATABASE_URL="postgresql://postgres:123456@localhost:5432/siscont_erp"

# Configurações do JWT
# ⚠️ IMPORTANTE: Substitua pela chave gerada pelo script
JWT_SECRET="COLE_AQUI_A_CHAVE_GERADA_PELO_SCRIPT"

# Configurações do Servidor
PORT=5000
NODE_ENV=development

# Configurações de Segurança
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Configurações de Log
LOG_LEVEL=info
LOG_FILE=logs/app.log

# Configurações de Email (opcional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu_email@gmail.com
SMTP_PASS=sua_senha_de_app

# Configurações de Upload
UPLOAD_PATH=uploads
MAX_FILE_SIZE=5242880

# Configurações de Backup
BACKUP_PATH=backups
BACKUP_RETENTION_DAYS=30
```

## 🗄️ Configuração do PostgreSQL

### **Opção 1: Instalação Local**
1. Baixe: https://www.postgresql.org/download/windows/
2. Instale com senha: `123456` (ou altere no .env)
3. Crie o banco: `siscont_erp`

### **Opção 2: Docker**
```bash
docker run --name postgres-siscont -e POSTGRES_PASSWORD=123456 -e POSTGRES_DB=siscont_erp -p 5432:5432 -d postgres:14
```

## 🔑 Geração da Chave JWT

Execute o script para gerar uma chave segura:
```bash
cd backend
node generate-jwt-secret.js
```

## ⚠️ Configurações Importantes

### **DATABASE_URL:**
- `postgres` = usuário padrão
- `123456` = senha (altere se necessário)
- `localhost:5432` = servidor e porta
- `siscont_erp` = nome do banco

### **JWT_SECRET:**
- Deve ser uma string longa e aleatória
- Nunca compartilhe ou commite no Git
- Use chaves diferentes para dev/prod

### **Email (Opcional):**
- Deixe como está se não usar funcionalidades de email
- Para usar Gmail, ative "Senhas de App" na conta Google

## 🚀 Próximos Passos

1. ✅ Instalar PostgreSQL
2. ✅ Gerar chave JWT
3. ✅ Criar arquivo .env
4. ✅ Executar migrations: `npm run db:migrate`
5. ✅ Popular dados: `npm run db:seed`
6. ✅ Iniciar servidor: `npm run dev` 