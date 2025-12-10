import { Router } from 'express';
import { PublicController } from '../controllers/PublicController';
import { ChildCompanionController } from '../controllers/ChildCompanionController';

const router = Router();
const publicController = new PublicController();
const childCompanionController = new ChildCompanionController();

/**
 * @swagger
 * /api/public/events/{slug}:
 *   get:
 *     summary: Buscar detalhes públicos do evento por slug
 *     tags: [Public]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *           example: aniversario-joao
 *     responses:
 *       200:
 *         description: Detalhes do evento
 *       404:
 *         description: Evento não encontrado
 */
router.get('/events/:slug', publicController.getEventBySlug);

/**
 * @swagger
 * /api/public/guest/{code}:
 *   get:
 *     summary: Buscar status do convidado por código
 *     tags: [Public]
 *     parameters:
 *       - in: path
 *         name: code
 *         required: true
 *         schema:
 *           type: string
 *           example: XLR8
 *     responses:
 *       200:
 *         description: Dados do convidado
 *       404:
 *         description: Código inválido
 */
router.get('/guest/:code', publicController.getGuestByCode);

/**
 * @swagger
 * /api/public/confirm:
 *   post:
 *     summary: Confirmar presença (público)
 *     tags: [Public]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - code
 *             properties:
 *               code:
 *                 type: string
 *                 example: XLR8
 *     responses:
 *       200:
 *         description: Presença confirmada
 *       400:
 *         description: Código inválido ou já respondido
 */
router.post('/confirm', publicController.confirmPresence);

/**
 * @swagger
 * /api/public/decline:
 *   post:
 *     summary: Recusar convite (público)
 *     tags: [Public]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - code
 *             properties:
 *               code:
 *                 type: string
 *                 example: AB12
 *     responses:
 *       200:
 *         description: Resposta registrada
 */
router.post('/decline', publicController.declinePresence);

/**
 * @swagger
 * /api/public/qrcode/{code}:
 *   get:
 *     summary: Gerar QR Code (público - apenas para confirmados)
 *     tags: [Public]
 *     parameters:
 *       - in: path
 *         name: code
 *         required: true
 *         schema:
 *           type: string
 *           example: XLR8
 *     responses:
 *       200:
 *         description: QR Code gerado
 *       400:
 *         description: Convidado não confirmou presença
 */
router.get('/qrcode/:code', publicController.getQRCode);

/**
 * @swagger
 * /api/public/child-companion/add:
 *   post:
 *     summary: Adicionar criança como acompanhante (público)
 *     tags: [Public]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - age
 *               - guestCode
 *             properties:
 *               name:
 *                 type: string
 *                 example: João Silva
 *               age:
 *                 type: integer
 *                 example: 5
 *               guestCode:
 *                 type: string
 *                 example: XLR8
 *     responses:
 *       201:
 *         description: Criança adicionada com sucesso
 *       400:
 *         description: Idade acima do limite ou dados inválidos
 */
router.post('/child-companion/add', childCompanionController.addChildCompanion);

/**
 * @swagger
 * /api/public/child-companions/guest/{code}:
 *   get:
 *     summary: Buscar crianças de um convidado (público)
 *     tags: [Public]
 *     parameters:
 *       - in: path
 *         name: code
 *         required: true
 *         schema:
 *           type: string
 *           example: XLR8
 *     responses:
 *       200:
 *         description: Lista de crianças
 */
router.get('/child-companions/guest/:code', childCompanionController.getChildCompanionsByGuest);

export default router;