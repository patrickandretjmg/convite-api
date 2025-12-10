import { GuestRepository } from '../repositories/GuestRepository';
import { ChildCompanionRepository } from '../repositories/ChildCompanionRepository';
import { EventRepository } from '../repositories/EventRepository';
import { EventMemberRepository } from '../repositories/EventMemberRepository';
import { GuestStatus } from '../entities/Guest';

export class CheckInService {
  private guestRepository: GuestRepository;
  private childCompanionRepository: ChildCompanionRepository;
  private eventRepository: EventRepository;
  private eventMemberRepository: EventMemberRepository;

  constructor() {
    this.guestRepository = new GuestRepository();
    this.childCompanionRepository = new ChildCompanionRepository();
    this.eventRepository = new EventRepository();
    this.eventMemberRepository = new EventMemberRepository();
  }

  async checkInByCode(code: string, userId: string) {
    const guest = await this.guestRepository.findByCode(code);

    if (!guest) {
      throw new Error('Código inválido');
    }

    await this.validateAccess(guest.eventId, userId);

    if (guest.status !== GuestStatus.CONFIRMED) {
      throw new Error('Convidado não confirmou presença');
    }

    if (guest.checkedInAt) {
      return {
        alreadyCheckedIn: true,
        guest,
        message: 'Check-in já realizado anteriormente',
      };
    }

    const updatedGuest = await this.guestRepository.checkIn(guest.id);

    return {
      alreadyCheckedIn: false,
      guest: updatedGuest,
      message: 'Check-in realizado com sucesso',
    };
  }

  async searchGuestByName(eventId: string, name: string, userId: string) {
    await this.validateAccess(eventId, userId);

    const guests = await this.guestRepository.searchByName(eventId, name);

    return guests;
  }

  async searchChildByName(eventId: string, name: string, userId: string) {
    await this.validateAccess(eventId, userId);

    const children = await this.childCompanionRepository.searchByName(eventId, name);

    return children;
  }

  async checkInChild(childId: string, userId: string) {
    const child = await this.childCompanionRepository.findById(childId);

    if (!child) {
      throw new Error('Criança não encontrada');
    }

    await this.validateAccess(child.event.id, userId);

    if (child.checkedInAt) {
      return {
        alreadyCheckedIn: true,
        child,
        message: 'Check-in já realizado anteriormente',
      };
    }

    const updatedChild = await this.childCompanionRepository.checkIn(childId);

    return {
      alreadyCheckedIn: false,
      child: updatedChild,
      message: 'Check-in realizado com sucesso',
    };
  }

  async getEventCheckInStats(eventId: string, userId: string) {
    await this.validateAccess(eventId, userId);

    const event = await this.eventRepository.findById(eventId);

    if (!event) {
      throw new Error('Evento não encontrado');
    }

    const allGuests = await this.guestRepository.findAll(eventId);
    const allChildren = await this.childCompanionRepository.findAll(eventId);

    const guestsConfirmed = allGuests.filter((g: any) => g.status === GuestStatus.CONFIRMED);
    const guestsCheckedIn = guestsConfirmed.filter((g: any) => g.checkedInAt !== null);
    const guestsPending = guestsConfirmed.filter((g: any) => g.checkedInAt === null);

    const childrenCheckedIn = allChildren.filter((c: any) => c.checkedInAt !== null);
    const childrenPending = allChildren.filter((c: any) => c.checkedInAt === null);

    return {
      guests: {
        total: guestsConfirmed.length,
        checkedIn: guestsCheckedIn.length,
        pending: guestsPending.length,
      },
      children: {
        total: allChildren.length,
        checkedIn: childrenCheckedIn.length,
        pending: childrenPending.length,
      },
      overall: {
        total: guestsConfirmed.length + allChildren.length,
        checkedIn: guestsCheckedIn.length + childrenCheckedIn.length,
        pending: guestsPending.length + childrenPending.length,
      },
    };
  }

  private async validateAccess(eventId: string, userId: string) {
    const event = await this.eventRepository.findById(eventId);

    if (!event) {
      throw new Error('Evento não encontrado');
    }

    if (event.userId === userId) {
      return;
    }

    const hasAccess = await this.eventMemberRepository.hasAccess(eventId, userId);

    if (!hasAccess) {
      throw new Error('Você não tem permissão para acessar este evento');
    }
  }
}
