export interface ChildCompanion {
  id: string;
  name: string;
  age: number;
  guestId: string | null;
  eventId: string;
  confirmedAt: Date;
  checkedInAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateChildCompanionDTO {
  name: string;
  age: number;
  guestId?: string | null; // Opcional se criança vier sozinha
  eventId: string;
}

export interface UpdateChildCompanionDTO {
  name?: string;
  age?: number;
  guestId?: string | null;
}
