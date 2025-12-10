export enum EventMemberRole {
  VIEWER = 'VIEWER',
  CHECKER = 'CHECKER',
  MANAGER = 'MANAGER',
}

export interface EventMember {
  id: string;
  eventId: string;
  userId: string;
  role: EventMemberRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEventMemberDTO {
  eventId: string;
  userId: string;
  role: EventMemberRole;
}

export interface UpdateEventMemberDTO {
  role?: EventMemberRole;
}
