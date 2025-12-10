import prisma from '../config/database';
import { CreateChildCompanionDTO, UpdateChildCompanionDTO } from '../entities/ChildCompanion';

export class ChildCompanionRepository {
  async create(data: CreateChildCompanionDTO) {
    return await prisma.childCompanion.create({
      data: {
        name: data.name,
        age: data.age,
        guestId: data.guestId || null,
        eventId: data.eventId,
      },
    });
  }

  async findAll(eventId: string) {
    return await prisma.childCompanion.findMany({
      where: { eventId },
      include: {
        guest: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByGuestId(guestId: string) {
    return await prisma.childCompanion.findMany({
      where: { guestId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    return await prisma.childCompanion.findUnique({
      where: { id },
      include: {
        guest: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
        event: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });
  }

  async update(id: string, data: UpdateChildCompanionDTO) {
    return await prisma.childCompanion.update({
      where: { id },
      data: {
        name: data.name,
        age: data.age,
        guestId: data.guestId !== undefined ? data.guestId : undefined,
      },
    });
  }

  async delete(id: string) {
    return await prisma.childCompanion.delete({
      where: { id },
    });
  }

  async checkIn(id: string) {
    return await prisma.childCompanion.update({
      where: { id },
      data: {
        checkedInAt: new Date(),
      },
    });
  }

  async searchByName(eventId: string, name: string) {
    return await prisma.childCompanion.findMany({
      where: {
        eventId,
        name: {
          contains: name,
          mode: 'insensitive',
        },
      },
      include: {
        guest: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
      },
      orderBy: { name: 'asc' },
    });
  }
}
