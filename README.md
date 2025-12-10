# 🎉 Event Invitation API

Sistema completo de gerenciamento de convites para eventos com QR Code, check-in e controle de convidados.

## ✨ Funcionalidades

- ✅ Autenticação JWT + Google OAuth
- ✅ Gerenciamento de eventos
- ✅ Sistema de convites com código único
- ✅ Confirmação de presença (aceitar/recusar)
- ✅ Geração de QR Code para check-in
- ✅ Sistema de acompanhantes adultos e crianças
- ✅ Check-in por código, QR Code ou busca por nome
- ✅ Dashboard com estatísticas em tempo real
- ✅ Sistema de roles (Admin/User)
- ✅ Gerenciamento de membros de eventos
- ✅ Envio de e-mails (SMTP)
- ✅ Documentação Swagger

## 🚀 DEPLOY EM PRODUÇÃO

### 📖 Guia Completo Passo a Passo

**[→ Leia PASSO_A_PASSO_HOSTINGER.md](./PASSO_A_PASSO_HOSTINGER.md)** ⭐

Guia visual completo com 9 passos numerados (~60 minutos)

### 📚 Outros Guias Disponíveis

- **[RESUMO_DEPLOY.md](./RESUMO_DEPLOY.md)** - Visão geral (5 min)
- **[DEPLOY_RAPIDO.md](./DEPLOY_RAPIDO.md)** - Guia rápido (45 min)
- **[INDICE_DOCUMENTACAO.md](./INDICE_DOCUMENTACAO.md)** - Índice completo

## 🛠️ Desenvolvimento Local

### Pré-requisitos

- Node.js 18+
- PostgreSQL
- npm ou yarn

### Instalação

```bash
# 1. Clonar repositório
git clone seu-repositorio
cd event-invitation-api

# 2. Instalar dependências
npm install

# 3. Configurar variáveis de ambiente
cp .env.example .env
# Edite o .env com suas credenciais

# 4. Subir PostgreSQL (Docker)
npm run docker:up

# 5. Rodar migrations
npm run prisma:migrate

# 6. (Opcional) Popular banco
npm run prisma:seed

# 7. Iniciar servidor
npm run dev
```

Servidor rodando em: `http://localhost:3333`

### Scripts Disponíveis

```bash
npm run dev              # Desenvolvimento
npm run build            # Build para produção
npm start                # Rodar build
npm run prisma:migrate   # Rodar migrations
npm run prisma:studio    # Abrir Prisma Studio
npm run prisma:seed      # Popular banco
```

## 📊 Endpoints Principais

| Endpoint | Descrição |
|----------|-----------|
| `/health` | Health check |
| `/api/auth/login` | Login com email/senha |
| `/api/auth/google` | Login com Google |
| `/api/events` | CRUD de eventos |
| `/api/guests` | CRUD de convidados |
| `/api/check-in` | Sistema de check-in |
| `/api/event-members` | Gerenciar membros |
| `/api-docs` | Documentação Swagger |

## 🔐 Autenticação

### Usuários de Teste

```
Admin:
- Email: admin@teste.com
- Senha: Admin123

Usuário Comum:
- Email: user@teste.com  
- Senha: Admin123
```

## 🗄️ Banco de Dados

### Schema Prisma

- **User**: Usuários do sistema (Admin/User)
- **Event**: Eventos criados
- **Guest**: Convidados
- **ChildCompanion**: Crianças acompanhantes
- **EventMember**: Membros com acesso ao evento

### Migrations

```bash
# Criar nova migration
npm run prisma:migrate

# Aplicar migrations em produção
npx prisma migrate deploy
```

## 📖 Documentação Completa

Toda a documentação está em:

```
📁 Documentação/
├── PASSO_A_PASSO_HOSTINGER.md   ⭐ Começe aqui
├── INDICE_DOCUMENTACAO.md        Índice completo
├── DEPLOY_RAPIDO.md              Guia rápido
├── CREDENCIAIS.md                Login e exemplos
├── SISTEMA_PERFIS_CONFERENCIA.md Roles e check-in
└── ... (14 arquivos no total)
```

## 🔧 Tecnologias

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Linguagem**: TypeScript
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Autenticação**: JWT + Passport (Google OAuth)
- **Validação**: Zod
- **Documentação**: Swagger
- **QR Code**: qrcode
- **Email**: Nodemailer

## 🌐 Estrutura do Projeto

```
src/
├── config/          Configurações
├── controllers/     Controllers
├── entities/        Tipos/Interfaces
├── middlewares/     Middlewares
├── repositories/    Camada de dados
├── routes/          Rotas
├── services/        Lógica de negócio
├── utils/           Utilitários
├── validators/      Validações Zod
└── server.ts        Entrada principal
```

## 🧪 Testes

```bash
# Rodar testes (quando implementados)
npm test

# Lint
npm run lint

# Format
npm run format
```

## 📝 Variáveis de Ambiente

Exemplo de `.env`:

```env
DATABASE_URL="postgresql://user:pass@host:5432/db"
PORT=3333
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
JWT_SECRET=sua-chave-secreta-forte
GOOGLE_CLIENT_ID=seu-google-id
GOOGLE_CLIENT_SECRET=seu-google-secret
SMTP_HOST=smtp.gmail.com
SMTP_USER=seu-email
SMTP_PASS=sua-senha-app
```

## 🚀 Deploy

### Hostinger (Recomendado)

Siga o guia: **[PASSO_A_PASSO_HOSTINGER.md](./PASSO_A_PASSO_HOSTINGER.md)**

### Outras Plataformas

- Railway: Deploy automático via Git
- Render: Free tier disponível
- DigitalOcean: Droplets com Node.js

## 📞 Suporte

- **Issues**: Abra uma issue no GitHub
- **Documentação**: Veja pasta de documentação
- **Email**: seu-email@exemplo.com

## 📄 Licença

MIT

---

## 🎯 Status do Projeto

✅ **Backend**: 100% funcional
✅ **Build**: Pronto para produção
✅ **Documentação**: Completa
✅ **Deploy**: Guias disponíveis

---

**Desenvolvido com ❤️ para gerenciamento de eventos**
