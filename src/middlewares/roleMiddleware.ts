import { Request, Response, NextFunction } from 'express';
import { UserRole } from '../entities/Auth';

export const adminOnly = (req: Request, res: Response, next: NextFunction): void => {
  const userRole = req.userRole;

  if (!userRole || userRole !== UserRole.ADMIN) {
    res.status(403).json({
      success: false,
      message: 'Acesso negado. Apenas administradores podem acessar este recurso.',
    });
    return;
  }

  next();
};

export const requireRole = (allowedRoles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const userRole = req.userRole;

    if (!userRole || !allowedRoles.includes(userRole)) {
      res.status(403).json({
        success: false,
        message: 'Acesso negado. Você não tem permissão para acessar este recurso.',
      });
      return;
    }

    next();
  };
};
