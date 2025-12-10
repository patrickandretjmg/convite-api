import { Router } from 'express';
import { CheckInController } from '../controllers/CheckInController';
import { CheckInListController } from '../controllers/CheckInListController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();
const checkInController = new CheckInController();
const checkInListController = new CheckInListController();

router.use(authMiddleware);

// Check-in de convidado por código
router.post('/code', checkInController.checkInByCode);

// Buscar convidado por nome
router.get('/events/:eventId/guests/search', checkInController.searchGuest);

// Buscar criança por nome
router.get('/events/:eventId/children/search', checkInController.searchChild);

// Check-in de criança
router.post('/children/:childId', checkInController.checkInChild);

// Estatísticas de check-in do evento
router.get('/events/:eventId/stats', checkInController.getCheckInStats);

// Lista completa de convidados com status de check-in
router.get('/events/:eventId/list', checkInListController.getCheckInList);

export default router;
