export interface Event {
  id: string;
  name: string;
  description: string | null;
  date: Date;
  time: string;
  location: string;
  slug: string;
  status: EventStatus;
  confirmationDeadline: Date | null;
  idadeLimiteCriancaSemCodigo: number | null; // Idade limite para criança sem código
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum EventStatus {
  ACTIVE = 'ACTIVE',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
}

export interface CreateEventDTO {
  name: string;
  description?: string;
  date: Date;
  time: string;
  location: string;
  slug: string;
  userId: string;
  confirmationDeadline?: Date;
  idadeLimiteCriancaSemCodigo?: number; // Idade limite para criança sem código
}

export interface UpdateEventDTO {
  name?: string;
  description?: string;
  date?: Date;
  time?: string;
  location?: string;
  slug?: string;
  status?: EventStatus;
  confirmationDeadline?: Date;
  idadeLimiteCriancaSemCodigo?: number; // Idade limite para criança sem código
}