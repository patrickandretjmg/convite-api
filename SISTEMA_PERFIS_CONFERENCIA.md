# Sistema de Perfis de Usuário e Conferência de Convidados

## 📋 Resumo das Implementações

### 1. **Sistema de Roles (Perfis de Usuário)**

#### Tipos de Usuário:
- **ADMIN**: Acesso total a todos os eventos e funcionalidades
- **USER**: Acesso apenas aos eventos que criou ou foi adicionado como membro

#### Tipos de Membro de Evento:
- **VIEWER**: Apenas visualiza informações do evento
- **CHECKER**: Pode fazer check-in de convidados
- **MANAGER**: Pode gerenciar convidados (adicionar, editar, remover)

---

### 2. **Novos Endpoints Criados**

#### **Gerenciamento de Membros de Eventos**
Base: `/api/event-members`

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/events/:eventId` | Listar membros de um evento |
| POST | `/` | Adicionar membro a um evento |
| PATCH | `/:memberId` | Atualizar role de um membro |
| DELETE | `/:memberId` | Remover membro de um evento |

#### **Check-in (Conferência de Convidados)**
Base: `/api/check-in`

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/code` | Check-in por código do convidado |
| GET | `/events/:eventId/guests/search?name=` | Buscar convidado por nome |
| GET | `/events/:eventId/children/search?name=` | Buscar criança por nome |
| POST | `/children/:childId` | Check-in de criança |
| GET | `/events/:eventId/stats` | Estatísticas de check-in em tempo real |

---

### 3. **Gerenciamento de Membros de Eventos**

#### **Listar Membros de um Evento**
```typescript
GET /api/event-members/events/{eventId}
Headers: Authorization: Bearer {token}

Response: {
  "success": true,
  "data": [
    {
      "id": "...",
      "eventId": "...",
      "userId": "...",
      "role": "CHECKER",
      "user": {
        "id": "...",
        "name": "João Silva",
        "email": "joao@email.com"
      },
      "createdAt": "2025-12-04T...",
      "updatedAt": "2025-12-04T..."
    }
  ],
  "count": 1
}
```

#### **Adicionar Membro a um Evento**
```typescript
POST /api/event-members
Headers: Authorization: Bearer {token}
Body: {
  "eventId": "uuid-do-evento",
  "userEmail": "usuario@email.com",
  "role": "CHECKER"  // VIEWER | CHECKER | MANAGER
}

Response: {
  "success": true,
  "data": {
    "id": "...",
    "eventId": "...",
    "userId": "...",
    "role": "CHECKER",
    "user": {
      "name": "João Silva",
      "email": "joao@email.com"
    }
  },
  "message": "Membro adicionado com sucesso"
}
```

#### **Atualizar Role de um Membro**
```typescript
PATCH /api/event-members/{memberId}
Headers: Authorization: Bearer {token}
Body: {
  "role": "MANAGER"
}

Response: {
  "success": true,
  "data": { ... },
  "message": "Permissão atualizada com sucesso"
}
```

#### **Remover Membro de um Evento**
```typescript
DELETE /api/event-members/{memberId}
Headers: Authorization: Bearer {token}

Response: {
  "success": true,
  "message": "Membro removido com sucesso"
}
```

---

### 4. **Funcionalidades de Conferência**

#### **Check-in por Código**
```typescript
POST /api/check-in/code
Headers: Authorization: Bearer {token}
Body: {
  "code": "ABC123"
}

Response: {
  "success": true,
  "data": {
    "alreadyCheckedIn": false,
    "guest": { ... },
    "message": "Check-in realizado com sucesso"
  }
}
```

#### **Buscar Convidado por Nome**
```typescript
GET /api/check-in/events/{eventId}/guests/search?name=João
Headers: Authorization: Bearer {token}

Response: {
  "success": true,
  "data": [
    {
      "id": "...",
      "name": "João Silva",
      "code": "ABC123",
      "status": "CONFIRMED",
      "checkedInAt": null,
      ...
    }
  ],
  "count": 1
}
```

#### **Buscar Criança por Nome**
```typescript
GET /api/check-in/events/{eventId}/children/search?name=Maria
Headers: Authorization: Bearer {token}

Response: {
  "success": true,
  "data": [
    {
      "id": "...",
      "name": "Maria Silva",
      "age": 5,
      "checkedInAt": null,
      "guest": {
        "name": "João Silva (responsável)"
      }
    }
  ],
  "count": 1
}
```

#### **Check-in de Criança**
```typescript
POST /api/check-in/children/{childId}
Headers: Authorization: Bearer {token}

Response: {
  "success": true,
  "data": {
    "alreadyCheckedIn": false,
    "child": { ... },
    "message": "Check-in realizado com sucesso"
  }
}
```

#### **Estatísticas de Check-in em Tempo Real**
```typescript
GET /api/check-in/events/{eventId}/stats
Headers: Authorization: Bearer {token}

Response: {
  "success": true,
  "data": {
    "guests": {
      "total": 50,
      "checkedIn": 35,
      "pending": 15
    },
    "children": {
      "total": 20,
      "checkedIn": 12,
      "pending": 8
    },
    "overall": {
      "total": 70,
      "checkedIn": 47,
      "pending": 23
    }
  }
}
```

---

### 5. **Controle de Acesso**

#### **Validação Automática**
- Usuários só podem acessar eventos que:
  - Criaram (são proprietários)
  - Foram adicionados como membros (`EventMember`)
- Administradores (`ADMIN`) têm acesso total

#### **Middleware de Autorização**
- `authMiddleware`: Valida token JWT e adiciona `userId`, `userEmail`, `userRole` ao request
- `adminOnly`: Permite acesso apenas para administradores
- `requireRole([roles])`: Permite acesso apenas para roles específicos

---

### 6. **Fluxo de Uso no Frontend**

#### **Para Usuário Comum (USER):**
1. Login → Recebe token com role `USER`
2. Lista apenas seus eventos e eventos onde é membro
3. Pode fazer conferência (check-in) de convidados
4. Buscar convidados/crianças por nome
5. Ver estatísticas em tempo real

#### **Para Administrador (ADMIN):**
1. Login → Recebe token com role `ADMIN`
2. Vê todos os eventos do sistema
3. Pode adicionar/remover membros de eventos
4. Todas as funcionalidades de usuário comum

---

### 7. **Estrutura do Token JWT**

```typescript
{
  "userId": "uuid",
  "email": "usuario@email.com",
  "role": "USER" | "ADMIN"
}
```

---

### 8. **Banco de Dados - Novas Tabelas**

#### **Tabela `users`**
- Adicionado campo: `role` (ADMIN | USER)

#### **Nova Tabela `event_members`**
```sql
id          UUID
eventId     UUID (FK -> events)
userId      UUID (FK -> users)
role        ENUM (VIEWER | CHECKER | MANAGER)
createdAt   TIMESTAMP
updatedAt   TIMESTAMP
UNIQUE(eventId, userId)
```

---

### 9. ~~Como Adicionar Membro a um Evento~~ ✅ IMPLEMENTADO

**Endpoint disponível:**

**Endpoint disponível:**

```typescript
POST /api/event-members
Headers: Authorization: Bearer {token}
Body: {
  "eventId": "uuid-do-evento",
  "userEmail": "usuario@email.com",
  "role": "CHECKER"
}
```

**Roles disponíveis:**
- `VIEWER` - Apenas visualiza
- `CHECKER` - Pode fazer check-in
- `MANAGER` - Pode gerenciar convidados

---

### 10. **Exemplo de Uso - Tela de Conferência**

#### **Frontend pode implementar:**
1. **Busca rápida por código**
   - Input para digitar código
   - Botão "Check-in"
   - Feedback visual (já fez check-in, confirmado, etc)

2. **Busca por nome**
   - Input para buscar adultos
   - Input para buscar crianças
   - Lista de resultados com botão de check-in

3. **Dashboard em Tempo Real**
   - Card: Total de convidados
   - Card: Check-ins realizados
   - Card: Aguardando check-in
   - Gráfico de progresso

4. **Scanner QR Code** (já existente)
   - Usar câmera para ler QR Code
   - Check-in automático

---

### 11. **Migração Criada**

Arquivo: `20251204025315_add_user_roles_and_event_members`

**Alterações no banco:**
- Adiciona coluna `role` na tabela `users` (default: USER)
- Cria tabela `event_members`
- Cria enums `UserRole` e `EventMemberRole`

---

## ✅ Status: IMPLEMENTADO

Todas as funcionalidades foram implementadas e estão prontas para uso no frontend!

## 🚀 Próximos Passos (Frontend)

1. Criar interface de conferência de convidados
2. Implementar busca por nome (adultos e crianças)
3. Dashboard de estatísticas em tempo real
4. Gerenciamento de membros de eventos (adicionar/remover)
5. Filtros de permissão baseados em role
