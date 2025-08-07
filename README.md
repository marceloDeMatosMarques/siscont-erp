# 🏢 SISCONT ERP - Sistema de Gestão Empresarial

Sistema ERP completo desenvolvido em React.js (TypeScript) + Node.js (Express) + PostgreSQL, com foco em pequenas e médias empresas.

## 🚀 Tecnologias Utilizadas

### Frontend
- **React.js 18** com TypeScript
- **Vite** para build e desenvolvimento
- **Tailwind CSS** para estilização
- **React Router DOM** para navegação
- **React Hook Form** + **Zod** para formulários e validação
- **Zustand** para gerenciamento de estado
- **Axios** para requisições HTTP
- **Lucide React** para ícones
- **React Helmet Async** para SEO

### Backend
- **Node.js** com TypeScript
- **Express.js** como framework web
- **PostgreSQL** como banco de dados
- **Prisma ORM** para acesso ao banco
- **JWT** para autenticação
- **bcryptjs** para criptografia de senhas
- **Winston** para logs
- **Zod** para validação de dados

### DevOps & Ferramentas
- **Docker** para containerização
- **Git** para versionamento
- **ESLint** + **Prettier** para formatação
- **Jest** para testes

## 📋 Pré-requisitos

- **Node.js** 18+ 
- **PostgreSQL** 14+
- **Git**
- **Docker** (opcional)

## 🛠️ Instalação e Configuração

### 1. Clone o repositório
```bash
git clone <URL_DO_SEU_REPOSITORIO>
cd siscont-erp
```

### 2. Instale as dependências
```bash
npm run install:all
```

### 3. Configure o banco de dados

#### Opção A: PostgreSQL Local
1. Instale o PostgreSQL
2. Crie um banco de dados:
```sql
CREATE DATABASE siscont_erp;
```

#### Opção B: Docker (Recomendado)
```bash
docker run --name postgres-siscont -e POSTGRES_PASSWORD=123456 -e POSTGRES_DB=siscont_erp -p 5432:5432 -d postgres:14
```

### 4. Configure as variáveis de ambiente

#### Backend (.env)
```bash
cd backend
cp .env.example .env
```

Edite o arquivo `.env`:
```env
# Database
DATABASE_URL="postgresql://postgres:123456@localhost:5432/siscont_erp"

# JWT
JWT_SECRET="sua_chave_secreta_muito_segura_aqui"

# Server
PORT=5000
NODE_ENV=development

# Logs
LOG_LEVEL=info
```

#### Frontend (.env)
```bash
cd frontend
cp .env.example .env
```

Edite o arquivo `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Execute as migrações e seed
```bash
cd backend
npm run db:migrate
npm run db:seed
```

### 6. Inicie o projeto
```bash
# Na raiz do projeto
npm run dev
```

## 🔑 Credenciais de Acesso

Após executar o seed, você pode acessar com:

- **Admin**: `admin@siscont.com` / `123456`
- **Gerente**: `gerente@siscont.com` / `123456`
- **Financeiro**: `financeiro@siscont.com` / `123456`
- **Vendedor**: `vendedor@siscont.com` / `123456`

## 📁 Estrutura do Projeto

```
siscont-erp/
├── backend/                  # Servidor Node.js + Express
│   ├── src/
│   │   ├── controllers/     # Lógica de negócio
│   │   ├── routes/          # Definição de rotas da API
│   │   ├── middlewares/     # Middlewares customizados
│   │   ├── services/        # Serviços de negócio
│   │   ├── utils/           # Funções utilitárias
│   │   └── types/           # Definições TypeScript
│   ├── prisma/              # Schema e migrations do banco
│   └── package.json
├── frontend/                 # Aplicação React + TypeScript
│   ├── src/
│   │   ├── components/      # Componentes reutilizáveis
│   │   ├── pages/           # Páginas da aplicação
│   │   ├── store/           # Zustand stores
│   │   ├── services/        # APIs e serviços
│   │   ├── utils/           # Funções utilitárias
│   │   └── types/           # Definições TypeScript
│   └── package.json
└── package.json             # Scripts da raiz
```

## 🎯 Funcionalidades Implementadas

### ✅ **CRUD de Produtos - COMPLETO**
- Listagem com filtros e paginação
- Criação e edição de produtos
- Sistema de tags para produtos
- Controle de estoque
- Upload de imagens

### ✅ **CRUD de Categorias com Hierarquia - COMPLETO**
- Categorias principais e subcategorias
- Ordenação personalizada
- Validação de hierarquia
- Relacionamento com produtos

### ✅ **Sistema de Tags - COMPLETO**
- Tags coloridas para produtos
- CRUD completo de tags
- Relacionamento many-to-many com produtos

### ✅ **Autenticação e Autorização - COMPLETO**
- Login/logout com JWT
- Controle de permissões por role
- Middleware de autenticação
- Proteção de rotas

### 🚧 **Em Desenvolvimento**
- Dashboard executivo
- Relatórios financeiros
- Controle de estoque avançado
- Sistema de vendas
- Contas a pagar/receber

## 🔧 Scripts Disponíveis

### Scripts da Raiz do Projeto
```bash
npm run dev                    # Inicia frontend e backend simultaneamente
npm run install:all           # Instala dependências do backend e frontend
npm run build                 # Build de produção (frontend e backend)
npm run test                  # Executa todos os testes
npm run lint                  # Executa linting em todo o projeto
npm run lint:fix              # Corrige problemas de linting automaticamente
```

### Scripts do Backend
```bash
cd backend
npm run dev                   # Inicia servidor em modo desenvolvimento
npm run build                 # Build de produção
npm run start                 # Inicia servidor em modo produção
npm run db:migrate            # Executa migrações do banco
npm run db:seed               # Popula banco com dados de exemplo
npm run db:reset              # Reseta banco e executa seed
npm run test                  # Executa testes
npm run lint                  # Executa linting
```

### Scripts do Frontend
```bash
cd frontend
npm run dev                   # Inicia servidor de desenvolvimento
npm run build                 # Build de produção
npm run preview               # Preview do build de produção
npm run test                  # Executa testes
npm run lint                  # Executa linting
```

## 🌐 URLs de Acesso

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/health
- **Documentação API**: http://localhost:5000/api

## 📊 Banco de Dados

### Principais Tabelas
- **users** - Usuários do sistema
- **categories** - Categorias de produtos (hierárquicas)
- **products** - Produtos
- **tags** - Tags para produtos
- **product_tags** - Relacionamento produtos-tags
- **customers** - Clientes
- **suppliers** - Fornecedores
- **orders** - Pedidos
- **order_items** - Itens dos pedidos
- **movements** - Movimentações de estoque
- **payables** - Contas a pagar
- **receivables** - Contas a receber
- **audit_logs** - Logs de auditoria

## 🔒 Segurança

- Autenticação JWT
- Criptografia de senhas com bcrypt
- Validação de dados com Zod
- Rate limiting
- CORS configurado
- Headers de segurança com Helmet
- Logs de auditoria

## 🧪 Testes

```bash
# Executar todos os testes
npm run test

# Executar testes do backend
cd backend && npm run test

# Executar testes do frontend
cd frontend && npm run test
```

## 🐳 Docker

### Desenvolvimento
```bash
docker-compose up -d
```

### Produção
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 📝 Logs

Os logs são salvos em:
- **Backend**: `backend/logs/`
- **Frontend**: Console do navegador

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🆘 Suporte

Se você encontrar algum problema ou tiver dúvidas:

1. Verifique a seção de [Troubleshooting](#troubleshooting)
2. Abra uma [Issue](../../issues) no GitHub
3. Entre em contato: [seu-email@exemplo.com]

## 🔧 Troubleshooting

### Problemas Comuns

#### 1. Erro de conexão com banco
```bash
# Verifique se o PostgreSQL está rodando
# Verifique as credenciais no .env
# Execute: npm run db:migrate
```

#### 2. Porta já em uso
```bash
# Kill processos na porta
npx kill-port 3000 5000
# Ou reinicie o terminal
```

#### 3. Dependências não encontradas
```bash
# Limpe cache e reinstale
rm -rf node_modules package-lock.json
npm install
```

#### 4. Erro de TypeScript
```bash
# Execute linting
npm run lint:fix
# Verifique se todos os tipos estão corretos
```

## 📈 Roadmap

- [ ] Dashboard executivo completo
- [ ] Sistema de vendas
- [ ] Controle financeiro avançado
- [ ] Relatórios personalizados
- [ ] Sistema de notificações
- [ ] API mobile
- [ ] PWA (Progressive Web App)
- [ ] Integração com APIs externas
- [ ] Sistema de backup automático
- [ ] Multi-tenancy

---

**Desenvolvido com ❤️ para pequenas e médias empresas** 