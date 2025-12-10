import { Request, Response } from 'express';
import { ChildCompanionService } from '../services/ChildCompanionService';
import { 
  addChildCompanionSchema, 
  createChildCompanionSchema,
  childCompanionIdSchema 
} from '../validators/childCompanionValidator';
import { ZodError } from 'zod';

export class ChildCompanionController {
  private childCompanionService: ChildCompanionService;

  constructor() {
    this.childCompanionService = new ChildCompanionService();

    // Bind
    this.addChildCompanion = this.addChildCompanion.bind(this);
    this.createChildCompanion = this.createChildCompanion.bind(this);
    this.getChildCompanionsByGuest = this.getChildCompanionsByGuest.bind(this);
    this.getAllChildCompanions = this.getAllChildCompanions.bind(this);
    this.getChildCompanionById = this.getChildCompanionById.bind(this);
    this.deleteChildCompanion = this.deleteChildCompanion.bind(this);
    this.checkInChildCompanion = this.checkInChildCompanion.bind(this);
  }

  /**
   * POST /api/child-companions/add
   * Adicionar criança como acompanhante de um convidado
   */
  addChildCompanion = async (req: Request, res: Response) => {
    try {
      const { name, age, guestCode } = addChildCompanionSchema.parse(req.body);

      const childCompanion = await this.childCompanionService.addChildCompanion(
        name,
        age,
        guestCode
      );

      return res.status(201).json({
        success: true,
        data: childCompanion,
        message: 'Criança acompanhante adicionada com sucesso',
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          message: 'Dados inválidos',
          errors: error.issues,
        });
      }

      if (error instanceof Error) {
        return res.status(400).json({
          success: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        success: false,
        message: 'Erro ao adicionar criança acompanhante',
      });
    }
  };

  /**
   * POST /api/child-companions
   * Criar criança acompanhante (sem vincular a convidado específico)
   */
  createChildCompanion = async (req: Request, res: Response) => {
    try {
      const { name, age, guestCode } = createChildCompanionSchema.parse(req.body);

      // Buscar guestId se guestCode for fornecido
      let guestId: string | undefined;
      if (guestCode) {
        // Aqui você pode buscar o guest pelo código
        // Por enquanto, vou deixar como opcional
      }

      const data = {
        name,
        age,
        guestId,
        eventId: req.body.eventId, // Precisa ser passado no body
      };

      const childCompanion = await this.childCompanionService.createChildCompanion(data);

      return res.status(201).json({
        success: true,
        data: childCompanion,
        message: 'Criança registrada com sucesso',
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          message: 'Dados inválidos',
          errors: error.issues,
        });
      }

      if (error instanceof Error) {
        return res.status(400).json({
          success: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        success: false,
        message: 'Erro ao criar criança acompanhante',
      });
    }
  };

  /**
   * GET /api/child-companions/guest/:code
   * Buscar crianças de um convidado específico
   */
  getChildCompanionsByGuest = async (req: Request, res: Response) => {
    try {
      const { code } = req.params;
      const children = await this.childCompanionService.getChildCompanionsByGuest(code);

      return res.status(200).json({
        success: true,
        data: children,
      });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        success: false,
        message: 'Erro ao buscar crianças acompanhantes',
      });
    }
  };

  /**
   * GET /api/child-companions?eventId=xxx
   * Listar todas as crianças de um evento
   */
  getAllChildCompanions = async (req: Request, res: Response) => {
    try {
      const { eventId } = req.query;

      if (!eventId || typeof eventId !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'eventId é obrigatório',
        });
      }

      const children = await this.childCompanionService.getAllChildCompanions(eventId);

      return res.status(200).json({
        success: true,
        data: children,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Erro ao buscar crianças acompanhantes',
      });
    }
  };

  /**
   * GET /api/child-companions/:id
   * Buscar criança por ID
   */
  getChildCompanionById = async (req: Request, res: Response) => {
    try {
      const { id } = childCompanionIdSchema.parse(req.params);
      const child = await this.childCompanionService.getChildCompanionById(id);

      return res.status(200).json({
        success: true,
        data: child,
      });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        success: false,
        message: 'Erro ao buscar criança acompanhante',
      });
    }
  };

  /**
   * DELETE /api/child-companions/:id
   * Remover criança acompanhante
   */
  deleteChildCompanion = async (req: Request, res: Response) => {
    try {
      const { id } = childCompanionIdSchema.parse(req.params);
      await this.childCompanionService.deleteChildCompanion(id);

      return res.status(200).json({
        success: true,
        message: 'Criança acompanhante removida com sucesso',
      });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        success: false,
        message: 'Erro ao remover criança acompanhante',
      });
    }
  };

  /**
   * POST /api/child-companions/:id/checkin
   * Registrar check-in de criança
   */
  checkInChildCompanion = async (req: Request, res: Response) => {
    try {
      const { id } = childCompanionIdSchema.parse(req.params);
      const child = await this.childCompanionService.checkInChildCompanion(id);

      return res.status(200).json({
        success: true,
        data: child,
        message: 'Check-in realizado com sucesso',
      });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json({
          success: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        success: false,
        message: 'Erro ao realizar check-in',
      });
    }
  };
}
