import prisma from '../config/database';
import { CreateEventMemberDTO, UpdateEventMemberDTO } from '../entities/EventMember';

export class EventMemberRepository {
  async create(data: CreateEventMemberDTO) {
    return await prisma.eventMember.create({
      data,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findByEventId(eventId: string) {
    return await prisma.eventMember.findMany({
      where: { eventId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findByUserId(userId: string) {
    return await prisma.eventMember.findMany({
      where: { userId },
      include: {
        event: {
          select: {
            id: true,
            name: true,
            slug: true,
            date: true,
            location: true,
            status: true,
          },
        },
      },
    });
  }

  async findByEventAndUser(eventId: string, userId: string) {
    return await prisma.eventMember.findUnique({
      where: {
        eventId_userId: {
          eventId,
          userId,
        },
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findById(id: string) {
    return await prisma.eventMember.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async update(id: string, data: UpdateEventMemberDTO) {
    return await prisma.eventMember.update({
      where: { id },
      data,
    });
  }

  async updateRole(id: string, role: any) {
    return await prisma.eventMember.update({
      where: { id },
      data: { role },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async delete(id: string) {
    return await prisma.eventMember.delete({
      where: { id },
    });
  }

  async hasAccess(eventId: string, userId: string): Promise<boolean> {
    const member = await this.findByEventAndUser(eventId, userId);
    return !!member;
  }
}
