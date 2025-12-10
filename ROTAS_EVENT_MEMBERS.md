# 📋 Resumo de Rotas - Sistema de Gerenciamento de Membros

## ✅ Rotas Implementadas

### **1. Gerenciamento de Membros de Eventos**

#### **Listar Membros de um Evento**
```
GET /api/event-members/events/:eventId
```
- **Autenticação**: Requerida
- **Permissão**: Proprietário do evento ou ADMIN
- **Retorna**: Lista de membros com informações do usuário

#### **Adicionar Membro a um Evento**
```
POST /api/event-members
```
- **Autenticação**: Requerida
- **Permissão**: Proprietário do evento ou ADMIN
- **Body**:
  ```json
  {
    "eventId": "uuid",
    "userEmail": "usuario@email.com",
    "role": "VIEWER" | "CHECKER" | "MANAGER"
  }
  ```
- **Validações**:
  - ✅ Evento deve existir
  - ✅ Usuário deve existir
  - ✅ Usuário não pode já ser membro
  - ✅ Proprietário não pode ser adicionado como membro

#### **Atualizar Role de um Membro**
```
PATCH /api/event-members/:memberId
```
- **Autenticação**: Requerida
- **Permissão**: Proprietário do evento ou ADMIN
- **Body**:
  ```json
  {
    "role": "VIEWER" | "CHECKER" | "MANAGER"
  }
  ```

#### **Remover Membro de um Evento**
```
DELETE /api/event-members/:memberId
```
- **Autenticação**: Requerida
- **Permissão**: Proprietário do evento ou ADMIN

---

## 📊 Estrutura de Resposta

### **Sucesso - Listar Membros**
```json
{
  "success": true,
  "data": [
    {
      "id": "member-uuid",
      "eventId": "event-uuid",
      "userId": "user-uuid",
      "role": "CHECKER",
      "user": {
        "id": "user-uuid",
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

### **Sucesso - Adicionar Membro**
```json
{
  "success": true,
  "data": {
    "id": "member-uuid",
    "eventId": "event-uuid",
    "userId": "user-uuid",
    "role": "CHECKER",
    "user": {
      "id": "user-uuid",
      "name": "João Silva",
      "email": "joao@email.com"
    }
  },
  "message": "Membro adicionado com sucesso"
}
```

### **Erro - Sem Permissão**
```json
{
  "success": false,
  "message": "Você não tem permissão para gerenciar membros deste evento"
}
```

### **Erro - Usuário Já é Membro**
```json
{
  "success": false,
  "message": "Este usuário já é membro deste evento"
}
```

---

## 🔐 Controle de Permissões

### **Quem pode gerenciar membros:**
1. ✅ **Proprietário do evento** (userId === event.userId)
2. ✅ **Administrador** (role === ADMIN)

### **Validações Automáticas:**
- ❌ Usuários comuns não podem gerenciar membros de eventos que não criaram
- ❌ Não é possível adicionar o proprietário como membro
- ❌ Não é possível adicionar o mesmo usuário duas vezes
- ❌ Não é possível adicionar membro a evento inexistente

---

## 🎯 Tipos de Roles para Membros

| Role | Descrição | Permissões |
|------|-----------|------------|
| **VIEWER** | Visualizador | Apenas visualiza informações do evento |
| **CHECKER** | Conferente | Pode fazer check-in de convidados |
| **MANAGER** | Gerente | Pode gerenciar convidados (adicionar, editar, remover) |

---

## 🧪 Testando as Rotas

### **1. Login como Administrador**
```bash
POST http://localhost:3333/api/auth/login
Body: {
  "email": "admin@teste.com",
  "password": "Admin123"
}

# Copie o token retornado
```

### **2. Criar um Evento**
```bash
POST http://localhost:3333/api/events
Headers: Authorization: Bearer {token}
Body: {
  "name": "Meu Evento",
  "date": "2025-12-25T18:00:00Z",
  "time": "18:00",
  "location": "Local do Evento",
  "slug": "meu-evento-2025"
}

# Copie o eventId retornado
```

### **3. Adicionar Membro ao Evento**
```bash
POST http://localhost:3333/api/event-members
Headers: Authorization: Bearer {token}
Body: {
  "eventId": "{eventId do passo 2}",
  "userEmail": "user@teste.com",
  "role": "CHECKER"
}
```

### **4. Listar Membros**
```bash
GET http://localhost:3333/api/event-members/events/{eventId}
Headers: Authorization: Bearer {token}
```

### **5. Atualizar Role do Membro**
```bash
PATCH http://localhost:3333/api/event-members/{memberId}
Headers: Authorization: Bearer {token}
Body: {
  "role": "MANAGER"
}
```

### **6. Remover Membro**
```bash
DELETE http://localhost:3333/api/event-members/{memberId}
Headers: Authorization: Bearer {token}
```

---

## 📝 Notas Importantes

1. **Token JWT**: Todas as rotas requerem autenticação via Bearer Token
2. **Validação de E-mail**: O e-mail fornecido deve estar cadastrado no sistema
3. **Unique Constraint**: Um usuário pode ser membro de um evento apenas uma vez
4. **Cascade Delete**: Se o evento for deletado, todos os membros são removidos automaticamente
5. **Role Update**: Um membro pode ter seu role atualizado quantas vezes necessário

---

## 🚀 Próximos Passos (Frontend)

1. ✅ Criar interface para listar membros do evento
2. ✅ Formulário para adicionar novos membros (busca por e-mail)
3. ✅ Dropdown para alterar role dos membros
4. ✅ Botão para remover membros
5. ✅ Indicador visual das permissões de cada role
6. ✅ Filtro por role na listagem de membros

---

## ✨ Status

**Todas as rotas de gerenciamento de membros estão implementadas e funcionando!** 🎉

O servidor reiniciará automaticamente e as rotas estarão disponíveis em:
- `http://localhost:3333/api/event-members`
