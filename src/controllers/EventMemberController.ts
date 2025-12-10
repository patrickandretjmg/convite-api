import { Request, Response } from 'express';
import { EventMemberRepository } from '../repositories/EventMemberRepository';
import { UserRepository } from '../repositories/UserRepository';
import { EventRepository } from '../repositories/EventRepository';

export class EventMemberController {
  private eventMemberRepository: EventMemberRepository;
  private userRepository: UserRepository;
  private eventRepository: EventRepository;

  constructor() {
    this.eventMemberRepository = new EventMemberRepository();
    this.userRepository = new UserRepository();
    this.eventRepository = new EventRepository();

    this.listEventMembers = this.listEventMembers.bind(this);
    this.addMember = this.addMember.bind(this);
    this.updateMemberRole = this.updateMemberRole.bind(this);
    this.removeMember = this.removeMember.bind(this);
  }

  async listEventMembers(req: Request, res: Response) {
    try {
      const { eventId } = req.params;
      const userId = req.userId!;
      const userRole = req.userRole;

      const event = await this.eventRepository.findById(eventId);
      if (!event) {
        return res.status(404).json({
          success: false,
          message: 'Evento não encontrado',
        });
      }

      if (event.userId !== userId && userRole !== 'ADMIN') {
        return res.status(403).json({
          success: false,
          message: 'Você não tem permissão para gerenciar membros deste evento',
        });
      }

      const members = await this.eventMemberRepository.findByEventId(eventId);

      return res.json({
        success: true,
        data: members,
        count: members.length,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message || 'Erro ao listar membros',
      });
    }
  }

  async addMember(req: Request, res: Response) {
    try {
      const { eventId, userEmail, role } = req.body;
      const currentUserId = req.userId!;
      const currentUserRole = req.userRole;

      if (!eventId || !userEmail || !role) {
        return res.status(400).json({
          success: false,
          message: 'eventId, userEmail e role são obrigatórios',
        });
      }

      const event = await this.eventRepository.findById(eventId);
      if (!event) {
        return res.status(404).json({
          success: false,
          message: 'Evento não encontrado',
        });
      }

      if (event.userId !== currentUserId && currentUserRole !== 'ADMIN') {
        return res.status(403).json({
          success: false,
          message: 'Você não tem permissão para adicionar membros a este evento',
        });
      }

      const user = await this.userRepository.findByEmail(userEmail);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'Usuário não encontrado com este e-mail',
        });
      }

      if (user.id === event.userId) {
        return res.status(400).json({
          success: false,
          message: 'O proprietário do evento não pode ser adicionado como membro',
        });
      }

      const existingMember = await this.eventMemberRepository.findByEventAndUser(
        eventId,
        user.id
      );
      if (existingMember) {
        return res.status(400).json({
          success: false,
          message: 'Este usuário já é membro deste evento',
        });
      }

      const member = await this.eventMemberRepository.create({
        eventId,
        userId: user.id,
        role,
      });

      return res.status(201).json({
        success: true,
        data: member,
        message: 'Membro adicionado com sucesso',
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message || 'Erro ao adicionar membro',
      });
    }
  }

  async updateMemberRole(req: Request, res: Response) {
    try {
      const { memberId } = req.params;
      const { role } = req.body;
      const currentUserId = req.userId!;
      const currentUserRole = req.userRole;

      if (!role) {
        return res.status(400).json({
          success: false,
          message: 'role é obrigatório',
        });
      }

      const member = await this.eventMemberRepository.findById(memberId);
      if (!member) {
        return res.status(404).json({
          success: false,
          message: 'Membro não encontrado',
        });
      }

      const event = await this.eventRepository.findById(member.eventId);
      if (!event) {
        return res.status(404).json({
          success: false,
          message: 'Evento não encontrado',
        });
      }

      if (event.userId !== currentUserId && currentUserRole !== 'ADMIN') {
        return res.status(403).json({
          success: false,
          message: 'Você não tem permissão para atualizar este membro',
        });
      }

      const updatedMember = await this.eventMemberRepository.updateRole(memberId, role);

      return res.json({
        success: true,
        data: updatedMember,
        message: 'Permissão atualizada com sucesso',
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message || 'Erro ao atualizar permissão',
      });
    }
  }

  async removeMember(req: Request, res: Response) {
    try {
      const { memberId } = req.params;
      const currentUserId = req.userId!;
      const currentUserRole = req.userRole;

      const member = await this.eventMemberRepository.findById(memberId);
      if (!member) {
        return res.status(404).json({
          success: false,
          message: 'Membro não encontrado',
        });
      }

      const event = await this.eventRepository.findById(member.eventId);
      if (!event) {
        return res.status(404).json({
          success: false,
          message: 'Evento não encontrado',
        });
      }

      if (event.userId !== currentUserId && currentUserRole !== 'ADMIN') {
        return res.status(403).json({
          success: false,
          message: 'Você não tem permissão para remover este membro',
        });
      }

      await this.eventMemberRepository.delete(memberId);

      return res.json({
        success: true,
        message: 'Membro removido com sucesso',
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message || 'Erro ao remover membro',
      });
    }
  }
}
