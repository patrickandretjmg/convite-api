import { Router } from 'express';
import eventRoutes from './eventRoutes';
import guestRoutes from './guestRoutes';
import publicRoutes from './publicRoutes';
import authRoutes from './authRoutes';
import childCompanionRoutes from './childCompanionRoutes';
import checkInRoutes from './checkInRoutes';
import eventMemberRoutes from './eventMemberRoutes';

const router = Router();

// Rotas de autenticação
router.use('/auth', authRoutes);

// Rotas administrativas (futuro: protegidas por autenticação)
router.use('/events', eventRoutes);
router.use('/guests', guestRoutes);
router.use('/child-companions', childCompanionRoutes);

// Rotas de check-in (conferência de convidados)
router.use('/check-in', checkInRoutes);

// Rotas de gerenciamento de membros de eventos
router.use('/event-members', eventMemberRoutes);

// Rotas públicas (sem autenticação)
router.use('/public', publicRoutes);

export default router;