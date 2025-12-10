import { Request, Response } from 'express';
import { CheckInService } from '../services/CheckInService';

export class CheckInController {
  private checkInService: CheckInService;

  constructor() {
    this.checkInService = new CheckInService();

    this.checkInByCode = this.checkInByCode.bind(this);
    this.searchGuest = this.searchGuest.bind(this);
    this.searchChild = this.searchChild.bind(this);
    this.checkInChild = this.checkInChild.bind(this);
    this.getCheckInStats = this.getCheckInStats.bind(this);
  }

  async checkInByCode(req: Request, res: Response) {
    try {
      const { code } = req.body;
      const userId = req.userId!;

      if (!code) {
        return res.status(400).json({
          success: false,
          message: 'Código é obrigatório',
        });
      }

      const result = await this.checkInService.checkInByCode(code, userId);

      return res.status(200).json({
        success: true,
        data: result,
        message: result.message,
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
  }

  async searchGuest(req: Request, res: Response) {
    try {
      const { eventId } = req.params;
      const { name } = req.query;
      const userId = req.userId!;

      if (!name || typeof name !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'Nome é obrigatório para busca',
        });
      }

      const guests = await this.checkInService.searchGuestByName(eventId, name, userId);

      return res.status(200).json({
        success: true,
        data: guests,
        count: guests.length,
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
        message: 'Erro ao buscar convidados',
      });
    }
  }

  async searchChild(req: Request, res: Response) {
    try {
      const { eventId } = req.params;
      const { name } = req.query;
      const userId = req.userId!;

      if (!name || typeof name !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'Nome é obrigatório para busca',
        });
      }

      const children = await this.checkInService.searchChildByName(eventId, name, userId);

      return res.status(200).json({
        success: true,
        data: children,
        count: children.length,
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
        message: 'Erro ao buscar crianças',
      });
    }
  }

  async checkInChild(req: Request, res: Response) {
    try {
      const { childId } = req.params;
      const userId = req.userId!;

      const result = await this.checkInService.checkInChild(childId, userId);

      return res.status(200).json({
        success: true,
        data: result,
        message: result.message,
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
        message: 'Erro ao realizar check-in da criança',
      });
    }
  }

  async getCheckInStats(req: Request, res: Response) {
    try {
      const { eventId } = req.params;
      const userId = req.userId!;

      const stats = await this.checkInService.getEventCheckInStats(eventId, userId);

      return res.status(200).json({
        success: true,
        data: stats,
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
        message: 'Erro ao buscar estatísticas de check-in',
      });
    }
  }
}
