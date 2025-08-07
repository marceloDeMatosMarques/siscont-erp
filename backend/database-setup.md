# 🗄️ Configuração do Banco de Dados PostgreSQL + Prisma

## 📋 Pré-requisitos

### 1. PostgreSQL Instalado e Rodando
- ✅ PostgreSQL instalado no Windows
- ✅ Serviço rodando na porta 5432
- ✅ Usuário `postgres` com senha `123456`

### 2. Verificar se PostgreSQL está rodando
```bash
# Verificar se a porta 5432 está em uso
netstat -an | findstr :5432
```

**Resultado esperado:**
```
TCP    0.0.0.0:5432           0.0.0.0:0              LISTENING
```

## 🔧 Passo a Passo - Configuração do Banco

### Passo 1: Configurar o arquivo .env
```bash
# Na pasta backend/
copy env.example .env
```

**Verificar se o DATABASE_URL está correto:**
```
DATABASE_URL="postgresql://postgres:123456@localhost:5432/siscont_erp"
```

### Passo 2: Gerar Cliente Prisma
```bash
# Na pasta backend/
npx prisma generate
```

**Resultado esperado:**
```
✔ Generated Prisma Client (v5.x.x) to .\node_modules\.prisma\client in XXXms
```

### Passo 3: Criar o Banco de Dados
```bash
# Na pasta backend/
npx prisma db push
```

**Este comando vai:**
- ✅ Criar o banco `siscont_erp` se não existir
- ✅ Criar todas as tabelas baseadas no schema
- ✅ Aplicar as migrations

**Resultado esperado:**
```
Environment variables loaded from .env
Prisma schema loaded from prisma\schema.prisma
Datasource "db": PostgreSQL database "siscont_erp", schema "public" at "localhost:5432"

✔ Generated Prisma Client (v5.x.x) to .\node_modules\.prisma\client in XXXms
✔ Pushed to database
```

### Passo 4: Executar Migrations (Alternativo)
```bash
# Na pasta backend/
npx prisma migrate dev --name init
```

**Este comando vai:**
- ✅ Criar uma migration inicial
- ✅ Aplicar a migration no banco
- ✅ Gerar o cliente Prisma

### Passo 5: Popular com Dados Iniciais
```bash
# Na pasta backend/
npm run db:seed
```

**Resultado esperado:**
```
Environment variables loaded from .env
Prisma schema loaded from prisma\schema.prisma
Datasource "db": PostgreSQL database "siscont_erp", schema "public" at "localhost:5432"

✔ Seeded database with initial data
```

## 🛠️ Comandos Úteis do Prisma

### Verificar Status do Banco
```bash
npx prisma db pull
```

### Abrir Prisma Studio (Interface Visual)
```bash
npx prisma studio
```
**Acesse:** http://localhost:5555

### Resetar Banco (CUIDADO!)
```bash
npx prisma migrate reset
```

### Ver Migrations
```bash
npx prisma migrate status
```

### Gerar Nova Migration
```bash
npx prisma migrate dev --name nome_da_migration
```

## 🚨 Solução de Problemas

### Erro: "Authentication failed"
**Problema:** Credenciais incorretas
**Solução:**
1. Verificar se a senha do PostgreSQL é `123456`
2. Verificar se o usuário `postgres` existe
3. Verificar se o PostgreSQL está rodando

### Erro: "Database does not exist"
**Problema:** Banco `siscont_erp` não existe
**Solução:**
```bash
npx prisma db push
```

### Erro: "Connection refused"
**Problema:** PostgreSQL não está rodando
**Solução:**
1. Verificar se o serviço PostgreSQL está ativo
2. Reiniciar o serviço PostgreSQL

### Erro: "Port already in use"
**Problema:** Porta 5432 ocupada
**Solução:**
```bash
# Verificar o que está usando a porta
netstat -ano | findstr :5432
# Encerrar o processo se necessário
```

## 📊 Verificar se Funcionou

### 1. Testar Conexão
```bash
# Na pasta backend/
npx prisma studio
```

### 2. Verificar Tabelas Criadas
- ✅ users
- ✅ categories
- ✅ products
- ✅ customers
- ✅ suppliers
- ✅ movements
- ✅ orders
- ✅ order_items
- ✅ payables
- ✅ receivables
- ✅ audit_logs

### 3. Verificar Dados Iniciais
- ✅ Usuário admin criado
- ✅ Categorias de exemplo
- ✅ Produtos de exemplo

## 🎯 Próximos Passos

Após configurar o banco:

1. **Iniciar o Backend:**
   ```bash
   # Na pasta backend/
   npm run dev
   ```

2. **Iniciar o Frontend:**
   ```bash
   # Na pasta frontend/
   npm run dev
   ```

3. **Acessar a Aplicação:**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000
   - Prisma Studio: http://localhost:5555

## 📝 Notas Importantes

- **Sempre execute os comandos na pasta `backend/`**
- **Mantenha o PostgreSQL rodando**
- **Use `npx prisma db push` para desenvolvimento**
- **Use `npx prisma migrate dev` para produção**
- **Faça backup antes de resetar o banco** 