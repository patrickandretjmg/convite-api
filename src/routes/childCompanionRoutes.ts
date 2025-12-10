import { Router } from 'express';
import { ChildCompanionController } from '../controllers/ChildCompanionController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();
const childCompanionController = new ChildCompanionController();

// Rotas protegidas (requerem autenticação)
router.use(authMiddleware);

// POST /api/child-companions/add - Adicionar criança a um convidado
router.post('/add', childCompanionController.addChildCompanion);

// POST /api/child-companions - Criar criança sem vincular a convidado
router.post('/', childCompanionController.createChildCompanion);

// GET /api/child-companions?eventId=xxx - Listar todas do evento
router.get('/', childCompanionController.getAllChildCompanions);

// GET /api/child-companions/guest/:code - Buscar crianças de um convidado
router.get('/guest/:code', childCompanionController.getChildCompanionsByGuest);

// GET /api/child-companions/:id - Buscar por ID
router.get('/:id', childCompanionController.getChildCompanionById);

// DELETE /api/child-companions/:id - Remover criança
router.delete('/:id', childCompanionController.deleteChildCompanion);

// POST /api/child-companions/:id/checkin - Check-in de criança
router.post('/:id/checkin', childCompanionController.checkInChildCompanion);

export default router;
