import { Router } from 'express';
import { EventMemberController } from '../controllers/EventMemberController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();
const eventMemberController = new EventMemberController();

router.use(authMiddleware);

/**
 * @swagger
 * /api/event-members/events/{eventId}:
 *   get:
 *     summary: Listar membros de um evento
 *     tags: [Event Members]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de membros
 *       403:
 *         description: Sem permissão
 *       404:
 *         description: Evento não encontrado
 */
router.get('/events/:eventId', eventMemberController.listEventMembers);

/**
 * @swagger
 * /api/event-members:
 *   post:
 *     summary: Adicionar membro a um evento
 *     tags: [Event Members]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - eventId
 *               - userEmail
 *               - role
 *             properties:
 *               eventId:
 *                 type: string
 *               userEmail:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [VIEWER, CHECKER, MANAGER]
 *     responses:
 *       201:
 *         description: Membro adicionado com sucesso
 *       400:
 *         description: Dados inválidos
 *       403:
 *         description: Sem permissão
 */
router.post('/', eventMemberController.addMember);

/**
 * @swagger
 * /api/event-members/{memberId}:
 *   patch:
 *     summary: Atualizar role de um membro
 *     tags: [Event Members]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: memberId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - role
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [VIEWER, CHECKER, MANAGER]
 *     responses:
 *       200:
 *         description: Permissão atualizada
 *       403:
 *         description: Sem permissão
 *       404:
 *         description: Membro não encontrado
 */
router.patch('/:memberId', eventMemberController.updateMemberRole);

/**
 * @swagger
 * /api/event-members/{memberId}:
 *   delete:
 *     summary: Remover membro de um evento
 *     tags: [Event Members]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: memberId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Membro removido
 *       403:
 *         description: Sem permissão
 *       404:
 *         description: Membro não encontrado
 */
router.delete('/:memberId', eventMemberController.removeMember);

export default router;
