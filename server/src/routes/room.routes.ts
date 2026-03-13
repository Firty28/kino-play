import { Router } from 'express';
import { RoomController } from '~/controllers/room.controller.ts';
import { auth } from '~/middlewares/auth.middleware.ts';

const router = Router();
const roomController = new RoomController();

/**
 * @swagger
 * /rooms/create:
 *   post:
 *     summary: Создать новую комнату для просмотра
 *     description: Создает новую комнату для совместного просмотра фильма. Пользователь, создавший комнату, автоматически становится хостом. Требуется аутентификация.
 *     tags:
 *       - Rooms
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Название комнаты (например, "Вечер кино")
 *                 example: "Movie Night"
 *               invite_code:
 *                 type: string
 *                 description: Уникальный код приглашения для присоединения к комнате
 *                 example: "ABC123XYZ"
 *               film_url:
 *                 type: string
 *                 description: URL видео файла фильма
 *                 example: "https://example.com/movies/film.mp4"
 *               is_private:
 *                 type: boolean
 *                 description: Приватна ли комната (только по коду приглашения)
 *                 example: true
 *             required:
 *               - name
 *               - invite_code
 *               - film_url
 *     responses:
 *       201:
 *         description: Комната успешно создана
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *       400:
 *         description: Отсутствуют обязательные поля
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "invite_code, name and film_url are required"
 *       403:
 *         description: Пользователь не аутентифицирован
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User not auth"
 *       409:
 *         description: Код приглашения уже используется
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Invite code already exists"
 *       500:
 *         description: Ошибка сервера при создании комнаты
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/create', auth, roomController.create);

/**
 * @swagger
 * /rooms:
 *   get:
 *     summary: Получить все комнаты
 *     description: Возвращает список всех доступных комнат для просмотра фильмов
 *     tags:
 *       - Rooms
 *     responses:
 *       200:
 *         description: Успешно получен список комнат
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Room'
 *       500:
 *         description: Ошибка сервера при получении комнат
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/', roomController.getAll);

/**
 * @swagger
 * /rooms/{id}:
 *   get:
 *     summary: Получить комнату по ID
 *     description: Возвращает подробную информацию об одной комнате
 *     tags:
 *       - Rooms
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Уникальный идентификатор комнаты
 *         schema:
 *           type: number
 *           example: 1
 *     responses:
 *       200:
 *         description: Успешно получена информация о комнате
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *       400:
 *         description: Неверный ID комнаты
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Invalid room ID"
 *       404:
 *         description: Комната не найдена
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Room not found"
 *       500:
 *         description: Ошибка сервера при получении комнаты
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:id', roomController.getById);

/**
 * @swagger
 * /rooms/{id}:
 *   put:
 *     summary: Обновить информацию о комнате
 *     description: Обновляет параметры комнаты (название, URL фильма, статус приватности). Обычно может выполнять только хост комнаты.
 *     tags:
 *       - Rooms
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID комнаты для обновления
 *         schema:
 *           type: number
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Новое название комнаты
 *                 example: "Updated Movie Night"
 *               film_url:
 *                 type: string
 *                 description: Новый URL видео файла
 *                 example: "https://example.com/movies/new-film.mp4"
 *               is_private:
 *                 type: boolean
 *                 description: Новый статус приватности комнаты
 *                 example: false
 *             required:
 *               - name
 *               - film_url
 *               - is_private
 *     responses:
 *       200:
 *         description: Информация о комнате успешно обновлена
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Room'
 *       400:
 *         description: Неверные данные для обновления
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Invalid room ID"
 *       404:
 *         description: Комната не найдена
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Room not found"
 *       500:
 *         description: Ошибка сервера при обновлении комнаты
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id', roomController.update);

/**
 * @swagger
 * /rooms/{id}:
 *   delete:
 *     summary: Удалить комнату
 *     description: Удаляет комнату просмотра. Обычно может выполнять только хост комнаты. При удалении комнаты все участники будут исключены.
 *     tags:
 *       - Rooms
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID комнаты для удаления
 *         schema:
 *           type: number
 *           example: 1
 *     responses:
 *       200:
 *         description: Комната успешно удалена
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Room deleted successfully"
 *       400:
 *         description: Неверный ID комнаты
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Invalid room ID"
 *       404:
 *         description: Комната не найдена
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Room not found"
 *       500:
 *         description: Ошибка сервера при удалении комнаты
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/:id', roomController.delete);


export default router;