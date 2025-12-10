import { ChildCompanionRepository } from '../repositories/ChildCompanionRepository';
import { GuestRepository } from '../repositories/GuestRepository';
import { EventRepository } from '../repositories/EventRepository';
import { CreateChildCompanionDTO, UpdateChildCompanionDTO } from '../entities/ChildCompanion';

export class ChildCompanionService {
  private childCompanionRepository: ChildCompanionRepository;
  private guestRepository: GuestRepository;
  private eventRepository: EventRepository;

  constructor() {
    this.childCompanionRepository = new ChildCompanionRepository();
    this.guestRepository = new GuestRepository();
    this.eventRepository = new EventRepository();
  }

  /**
   * Adiciona uma criança como acompanhante de um convidado
   * A lógica verifica se a idade da criança está dentro do limite definido no evento
   */
  async addChildCompanion(name: string, age: number, guestCode: string) {
    // Buscar convidado principal (responsável)
    const guest = await this.guestRepository.findByCode(guestCode);

    if (!guest) {
      throw new Error('Convidado não encontrado');
    }

    // Buscar evento para verificar o limite de idade
    const event = await this.eventRepository.findById(guest.eventId);

    if (!event) {
      throw new Error('Evento não encontrado');
    }

    // VALIDAÇÃO PRINCIPAL: Verificar se a criança precisa de código
    if (event.idadeLimiteCriancaSemCodigo !== null && event.idadeLimiteCriancaSemCodigo !== undefined) {
      // Se a idade da criança for MAIOR que o limite, ela precisa de código
      if (age > event.idadeLimiteCriancaSemCodigo) {
        throw new Error(
          `Crianças com mais de ${event.idadeLimiteCriancaSemCodigo} anos precisam de código de convidado próprio`
        );
      }
    } else {
      // Se não há limite definido, todas as crianças precisam de código
      throw new Error('Este evento não aceita crianças sem código');
    }

    // Validar se evento está ativo
    if (event.status === 'CANCELLED') {
      throw new Error('Este evento foi cancelado');
    }

    // Validar se convidado já respondeu (confirmou ou recusou)
    // Se recusou, ainda pode adicionar criança (pois só a criança irá)
    if (guest.status === 'PENDING') {
      throw new Error('Você precisa responder o convite antes de adicionar crianças');
    }

    // Criar criança acompanhante
    const childCompanion = await this.childCompanionRepository.create({
      name,
      age,
      guestId: guest.id,
      eventId: guest.eventId,
    });

    return childCompanion;
  }

  /**
   * Registra uma criança sem vinculá-la a um convidado específico
   * (caso a criança venha sozinha ou seja registrada depois)
   */
  async createChildCompanion(data: CreateChildCompanionDTO) {
    // Buscar evento para validar
    const event = await this.eventRepository.findById(data.eventId);

    if (!event) {
      throw new Error('Evento não encontrado');
    }

    // Validar limite de idade
    if (event.idadeLimiteCriancaSemCodigo !== null && event.idadeLimiteCriancaSemCodigo !== undefined) {
      if (data.age > event.idadeLimiteCriancaSemCodigo) {
        throw new Error(
          `Crianças com mais de ${event.idadeLimiteCriancaSemCodigo} anos precisam de código próprio`
        );
      }
    }

    // Se tiver guestId, validar o convidado
    if (data.guestId) {
      const guest = await this.guestRepository.findById(data.guestId);
      if (!guest) {
        throw new Error('Convidado responsável não encontrado');
      }

      if (guest.eventId !== data.eventId) {
        throw new Error('Convidado deve pertencer ao mesmo evento');
      }
    }

    return await this.childCompanionRepository.create(data);
  }

  async getAllChildCompanions(eventId: string) {
    return await this.childCompanionRepository.findAll(eventId);
  }

  async getChildCompanionsByGuest(guestCode: string) {
    const guest = await this.guestRepository.findByCode(guestCode);

    if (!guest) {
      throw new Error('Convidado não encontrado');
    }

    return await this.childCompanionRepository.findByGuestId(guest.id);
  }

  async getChildCompanionById(id: string) {
    const childCompanion = await this.childCompanionRepository.findById(id);

    if (!childCompanion) {
      throw new Error('Criança acompanhante não encontrada');
    }

    return childCompanion;
  }

  async updateChildCompanion(id: string, data: UpdateChildCompanionDTO) {
    const childCompanion = await this.getChildCompanionById(id);

    // Se alterar idade, validar novamente o limite
    if (data.age !== undefined) {
      const event = await this.eventRepository.findById(childCompanion.event.id);

      if (event && event.idadeLimiteCriancaSemCodigo !== null) {
        if (data.age > event.idadeLimiteCriancaSemCodigo) {
          throw new Error(
            `Crianças com mais de ${event.idadeLimiteCriancaSemCodigo} anos precisam de código próprio`
          );
        }
      }
    }

    return await this.childCompanionRepository.update(id, data);
  }

  async deleteChildCompanion(id: string) {
    await this.getChildCompanionById(id);
    return await this.childCompanionRepository.delete(id);
  }

  async checkInChildCompanion(id: string) {
    const childCompanion = await this.getChildCompanionById(id);

    // Validar se já fez check-in
    if (childCompanion.checkedInAt) {
      throw new Error('Check-in já realizado anteriormente');
    }

    return await this.childCompanionRepository.checkIn(id);
  }
}
