# 🚀 Guia Completo: Como Subir o Projeto SISCONT ERP para o GitHub

## 📋 Pré-requisitos

- ✅ Git instalado no seu computador
- ✅ Conta no GitHub criada
- ✅ Repositório no GitHub criado: `https://github.com/marceloDeMatosMarques/siscont-erp.git`
- ✅ Projeto SISCONT ERP configurado localmente

## 🎯 Passo a Passo Detalhado

### 1. **Configurar suas informações do Git (SE VOCÊ AINDA NÃO FEZ)**

Abra o terminal na raiz do projeto (`C:\Users\marcelo_crcrj\Documents\SISCONT`) e execute:

```bash
# Configurar seu nome (substitua pelo seu nome real)
git config --global user.name "marceloDeMatosMarques"

# Configurar seu email (substitua pelo seu email real)
git config --global user.email "katispero@gmail.com"
```

**📍 Onde executar:** Na raiz do projeto (`C:\Users\marcelo_crcrj\Documents\SISCONT`)

### 2. **Verificar se o repositório Git já foi inicializado**

```bash
# Verificar se já existe um repositório Git
git status
```

Se aparecer algo como "fatal: not a git repository", execute:
```bash
git init
```

**📍 Onde executar:** Na raiz do projeto (`C:\Users\marcelo_crcrj\Documents\SISCONT`)

### 3. **Adicionar todos os arquivos ao Git**

```bash
# Adicionar todos os arquivos do projeto
git add .

# Verificar o que foi adicionado
git status
```

**📍 Onde executar:** Na raiz do projeto (`C:\Users\marcelo_crcrj\Documents\SISCONT`)

### 4. **Fazer o primeiro commit**

```bash
# Fazer o commit inicial
git commit -m "Initial commit: SISCONT ERP - Sistema de Gestão Empresarial completo"
```

**📍 Onde executar:** Na raiz do projeto (`C:\Users\marcelo_crcrj\Documents\SISCONT`)

### 5. **Renomear a branch principal para 'main'**

```bash
# Renomear a branch master para main
git branch -M main
```

**📍 Onde executar:** Na raiz do projeto (`C:\Users\marcelo_crcrj\Documents\SISCONT`)

### 6. **Conectar ao repositório do GitHub**

```bash
# Adicionar o repositório remoto do GitHub
git remote add origin https://github.com/marceloDeMatosMarques/siscont-erp.git

# Verificar se foi adicionado corretamente
git remote -v
```

**📍 Onde executar:** Na raiz do projeto (`C:\Users\marcelo_crcrj\Documents\SISCONT`)

### 7. **Fazer o push para o GitHub**

```bash
# Enviar o código para o GitHub
git push -u origin main
```

**📍 Onde executar:** Na raiz do projeto (`C:\Users\marcelo_crcrj\Documents\SISCONT`)

## 🔐 Autenticação no GitHub

### Opção A: Token de Acesso Pessoal (Recomendado)

1. **Criar um Token no GitHub:**
   - Acesse: https://github.com/settings/tokens
   - Clique em "Generate new token (classic)"
   - Selecione os escopos: `repo`, `workflow`
   - Clique em "Generate token"
   - **COPIE O TOKEN** (você não verá novamente!)

2. **Usar o Token:**
   - Quando o Git pedir usuário: digite seu nome de usuário do GitHub
   - Quando pedir senha: cole o token (não sua senha do GitHub)

### Opção B: GitHub CLI (Alternativa)

```bash
# Instalar GitHub CLI
winget install GitHub.cli

# Fazer login
gh auth login
```

## 📝 Comandos Completos em Sequência

Aqui estão todos os comandos que você precisa executar em sequência:

```bash
# 1. Navegar para a pasta do projeto
cd C:\Users\marcelo_crcrj\Documents\SISCONT

# 2. Configurar suas informações (se ainda não fez)
git config --global user.name "Marcelo de Matos Marques"
git config --global user.email "seu-email@exemplo.com"

# 3. Inicializar o repositório (se ainda não fez)
git init

# 4. Adicionar todos os arquivos
git add .

# 5. Fazer o commit
git commit -m "Initial commit: SISCONT ERP - Sistema de Gestão Empresarial completo"

# 6. Renomear branch para main
git branch -M main

# 7. Conectar ao GitHub
git remote add origin https://github.com/marceloDeMatosMarques/siscont-erp.git

# 8. Enviar para o GitHub
git push -u origin main
```

## 🚨 Possíveis Problemas e Soluções

### Problema 1: "fatal: remote origin already exists"
```bash
# Remover o remote existente
git remote remove origin

# Adicionar novamente
git remote add origin https://github.com/marceloDeMatosMarques/siscont-erp.git
```

### Problema 2: "Authentication failed"
- Verifique se está usando o token correto
- Certifique-se de que o token tem as permissões necessárias
- Tente criar um novo token

### Problema 3: "Permission denied"
```bash
# Verificar se o remote está correto
git remote -v

# Se estiver errado, corrigir
git remote set-url origin https://github.com/marceloDeMatosMarques/siscont-erp.git
```

### Problema 4: "Branch 'main' set up to track 'origin/main'"
- Isso é normal! Significa que deu certo
- Seu código foi enviado para o GitHub

## ✅ Como Verificar se Deu Certo

1. **No terminal:**
   ```bash
   git status
   ```
   Deve mostrar: "Your branch is up to date with 'origin/main'"

2. **No GitHub:**
   - Acesse: https://github.com/marceloDeMatosMarques/siscont-erp
   - Você deve ver todos os arquivos do projeto
   - O README.md deve aparecer na página inicial

## 🔄 Comandos para Futuras Atualizações

Depois que o projeto estiver no GitHub, para futuras atualizações:

```bash
# 1. Adicionar mudanças
git add .

# 2. Fazer commit
git commit -m "Descrição das mudanças"

# 3. Enviar para o GitHub
git push
```

## 📚 Comandos Úteis do Git

```bash
# Ver status do repositório
git status

# Ver histórico de commits
git log --oneline

# Ver branches
git branch

# Ver configurações
git config --list

# Ver remotes
git remote -v
```

## 🎉 Próximos Passos

Após subir o projeto para o GitHub:

1. **Adicionar descrição no repositório**
2. **Configurar tópicos (topics)** para facilitar a busca
3. **Criar Issues** para planejar próximas funcionalidades
4. **Configurar GitHub Pages** (opcional)
5. **Adicionar colaboradores** (se necessário)

## 📞 Suporte

Se encontrar problemas:

1. Verifique se todos os comandos foram executados na ordem correta
2. Confirme se o repositório no GitHub foi criado corretamente
3. Verifique se o token de acesso tem as permissões necessárias
4. Consulte a documentação oficial do Git: https://git-scm.com/doc

---

**🎯 Lembre-se:** Todos os comandos devem ser executados na pasta raiz do projeto: `C:\Users\marcelo_crcrj\Documents\SISCONT` 