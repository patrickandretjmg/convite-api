# Teste de Endpoint - Estatísticas do Evento

## Como testar a rota /api/events/:id/statistics

### 1. Fazer Login
```bash
POST http://localhost:3333/api/auth/login
Content-Type: application/json

{
  "email": "admin@teste.com",
  "password": "Admin123"
}
```

**Copie o token retornado**

### 2. Listar Eventos para pegar o ID
```bash
GET http://localhost:3333/api/events
Authorization: Bearer {seu-token-aqui}
```

**Copie o `id` de um evento**

### 3. Buscar Estatísticas
```bash
GET http://localhost:3333/api/events/{id-do-evento}/statistics
Authorization: Bearer {seu-token-aqui}
```

## Resposta Esperada

```json
{
  "success": true,
  "data": {
    "total": 4,
    "confirmed": 0,
    "pending": 4,
    "declined": 0,
    "adults": 0,
    "children": 3
  }
}
```

## Estrutura dos Dados Retornados

| Campo | Descrição |
|-------|-----------|
| `total` | Total de convidados adultos cadastrados |
| `confirmed` | Adultos que confirmaram presença |
| `pending` | Adultos que ainda não responderam |
| `declined` | Adultos que recusaram |
| `adults` | Adultos confirmados (mesmo valor de confirmed) |
| `children` | Total de crianças cadastradas |

## Verificações no Backend

### ✅ Rota configurada corretamente
```typescript
// src/routes/eventRoutes.ts (linha 109)
router.get('/:id/statistics', eventController.getStatistics);
```

### ✅ Controller implementado
```typescript
// src/controllers/EventController.ts (linha 222)
getStatistics = async (req: Request, res: Response) => {
  const { id } = eventIdSchema.parse(req.params);
  const statistics = await this.eventService.getEventStatistics(id);
  return res.status(200).json({
    success: true,
    data: statistics,
  });
}
```

### ✅ Service implementado
```typescript
// src/services/EventService.ts (linha 101)
async getEventStatistics(eventId: string) {
  const event = await this.eventRepository.findById(eventId);
  
  const totalGuests = event._count?.guests || 0;
  const totalChildren = event._count?.childCompanions || 0;
  const confirmedGuests = event.guests?.filter((g: any) => g.status === 'CONFIRMED').length || 0;
  const pendingGuests = event.guests?.filter((g: any) => g.status === 'PENDING').length || 0;
  const declinedGuests = event.guests?.filter((g: any) => g.status === 'DECLINED').length || 0;

  return {
    total: totalGuests,
    confirmed: confirmedGuests,
    pending: pendingGuests,
    declined: declinedGuests,
    adults: confirmedGuests,
    children: totalChildren,
  };
}
```

### ✅ Repository com include correto
```typescript
// src/repositories/EventRepository.ts (linha 21)
async findById(id: string) {
  return await prisma.event.findUnique({
    where: { id },
    include: {
      _count: {
        select: {
          guests: true,
          childCompanions: true,
        },
      },
      guests: {
        select: {
          status: true,
        },
      },
      childCompanions: {
        select: {
          id: true,
        },
      },
    },
  });
}
```

## Possíveis Problemas

### Problema 1: CORS
Se o frontend não conseguir acessar, verifique se o CORS está configurado para a porta correta:
```env
FRONTEND_URL=http://localhost:5173
```

### Problema 2: Autenticação
Certifique-se de incluir o token no header:
```
Authorization: Bearer {token}
```

### Problema 3: ID Inválido
Use um UUID válido do evento. Não use slug ou outro identificador.

## Teste Rápido com cURL

```bash
# 1. Login
curl -X POST http://localhost:3333/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@teste.com","password":"Admin123"}'

# 2. Copie o token e substitua abaixo
TOKEN="seu-token-aqui"

# 3. Listar eventos
curl -X GET http://localhost:3333/api/events \
  -H "Authorization: Bearer $TOKEN"

# 4. Copie o ID do evento e substitua abaixo
EVENT_ID="id-do-evento"

# 5. Buscar estatísticas
curl -X GET "http://localhost:3333/api/events/$EVENT_ID/statistics" \
  -H "Authorization: Bearer $TOKEN"
```

## Status

✅ **Endpoint implementado e funcionando**
✅ **Servidor rodando em http://localhost:3333**
✅ **Rota corrigida (duplicação removida)**

Se ainda não estiver funcionando no frontend, o problema pode ser:
1. URL incorreta no frontend
2. Token expirado
3. ID do evento incorreto
4. CORS bloqueando a requisição
