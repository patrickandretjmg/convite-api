import { z } from 'zod';

export const createChildCompanionSchema = z.object({
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres').max(100),
  age: z.number().int().min(0, 'Idade deve ser maior ou igual a 0').max(18, 'Idade deve ser menor ou igual a 18'),
  guestCode: z.string().length(4).optional(), // Código do responsável (opcional)
});

export const addChildCompanionSchema = z.object({
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres').max(100),
  age: z.number().int().min(0, 'Idade deve ser maior ou igual a 0').max(18, 'Idade deve ser menor ou igual a 18'),
  guestCode: z.string().length(4), // Código do convidado principal
});

export const childCompanionIdSchema = z.object({
  id: z.string().uuid('ID inválido'),
});
