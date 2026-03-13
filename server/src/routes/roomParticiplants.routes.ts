import { Router } from "express"
import { RoomParticipantController } from "~/controllers/roomParticipants.controller.ts"
import { auth } from "~/middlewares/auth.middleware.ts"

const controller = new RoomParticipantController()

const router = Router()

/**
 * @swagger
 * /room-participants:
 *   post:
 *     summary: Добавить участника в комнату
 *     description: Добавляет пользователя или гостя в комнату для просмотра фильма. Можно добавить либо зарегистрированного пользователя (user_id), либо гостя (guest_id).
 *     tags:
 *       - Room Participants
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               roomId:
 *                 type: number
 *                 description: ID комнаты
 *                 example: 1
 *               userId:
 *                 type: number
 *                 nullable: true
 *                 description: ID зарегистрированного пользователя (если добавляется пользователь)
 *                 example: 5
 *               guestId:
 *                 type: string
 *                 nullable: true
 *                 description: Уникальный ID гостя (если добавляется гость)
 *                 example: "guest123abc"
 *               role:
 *                 type: string
 *                 enum: ["host", "guest"]
 *                 description: Роль участника в комнате
 *                 example: "guest"
 *             required:
 *               - roomId
 *               - role
 *     responses:
 *       201:
 *         description: Участник успешно добавлен в комнату
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RoomParticipant'
 *       400:
 *         description: Ошибка валидации. Требуется userId или guestId
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Adding error"
 *       500:
 *         description: Ошибка сервера при добавлении участника
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post("/", controller.create)

/**
 * @swagger
 * /room-participants/invite/{inviteCode}:
 *   get:
 *     summary: Присоединиться к комнате по коду приглашения
 *     description: Добавляет авторизованного пользователя в комнату по коду приглашения. Требуется аутентификация.
 *     tags:
 *       - Room Participants
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: inviteCode
 *         in: path
 *         required: true
 *         description: Код приглашения для присоединения к комнате
 *         schema:
 *           type: string
 *           example: "ABC123XYZ"
 *     responses:
 *       200:
 *         description: Пользователь успешно присоединился к комнате
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RoomParticipant'
 *       400:
 *         description: Неверный код приглашения
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Invalid invite code"
 *       401:
 *         description: Требуется аутентификация
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Unauthorized"
 *       500:
 *         description: Ошибка сервера при присоединении к комнате
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/invite/:inviteCode", auth, controller.connectByInviteCode)

/**
 * @swagger
 * /room-participants:
 *   get:
 *     summary: Получить всех участников
 *     description: Возвращает список всех участников всех комнат
 *     tags:
 *       - Room Participants
 *     responses:
 *       200:
 *         description: Успешно получен список участников
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/RoomParticipant'
 *       500:
 *         description: Ошибка сервера при получении участников
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/", controller.getAll)

/**
 * @swagger
 * /room-participants/{id}:
 *   get:
 *     summary: Получить участника по ID
 *     description: Возвращает информацию об одном участнике комнаты
 *     tags:
 *       - Room Participants
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID участника комнаты
 *         schema:
 *           type: number
 *           example: 1
 *     responses:
 *       200:
 *         description: Успешно получена информация участника
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RoomParticipant'
 *       404:
 *         description: Участник не найден
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Room participant not found"
 *       500:
 *         description: Ошибка сервера при получении участника
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/:id", controller.getById)

/**
 * @swagger
 * /room-participants/{id}:
 *   put:
 *     summary: Обновить информацию об участнике
 *     description: Обновляет роль или другие параметры участника комнаты
 *     tags:
 *       - Room Participants
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID участника для обновления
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
 *               role:
 *                 type: string
 *                 enum: ["host", "guest"]
 *                 description: Новая роль участника
 *                 example: "host"
 *     responses:
 *       200:
 *         description: Информация об участнике успешно обновлена
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RoomParticipant'
 *       404:
 *         description: Участник не найден
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Failed to update room participant"
 *       500:
 *         description: Ошибка сервера при обновлении участника
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put("/:id", controller.update)

/**
 * @swagger
 * /room-participants/{id}:
 *   delete:
 *     summary: Удалить участника из комнаты
 *     description: Удаляет участника из комнаты просмотра (исключает пользователя)
 *     tags:
 *       - Room Participants
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID участника для удаления
 *         schema:
 *           type: number
 *           example: 1
 *     responses:
 *       200:
 *         description: Участник успешно удален из комнаты
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Participant removed successfully"
 *       404:
 *         description: Участник не найден
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Failed to delete room participant"
 *       500:
 *         description: Ошибка сервера при удалении участника
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete("/:id", controller.delete)

/**
 * @swagger
 * /room-participants/{id}/users:
 *   get:
 *     summary: Получить всех пользователей в комнате
 *     description: Возвращает список всех пользователей (участников), присоединившихся к конкретной комнате. Требуется аутентификация.
 *     tags:
 *       - Room Participants
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID комнаты
 *         schema:
 *           type: number
 *           example: 1
 *     responses:
 *       200:
 *         description: Успешно получен список пользователей в комнате
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/RoomParticipant'
 *       401:
 *         description: Требуется аутентификация
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Unauthorized"
 *       500:
 *         description: Ошибка сервера при получении пользователей
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get(
    "/:id/users",
    auth,
    controller.getUsers
);

/**
 * @swagger
 * /room-participants/room/{roomId}/user/{userId}/role:
 *   get:
 *     summary: Получить роль пользователя в комнате
 *     description: Возвращает роль конкретного пользователя в конкретной комнате (host или guest)
 *     tags:
 *       - Room Participants
 *     parameters:
 *       - name: roomId
 *         in: path
 *         required: true
 *         description: ID комнаты
 *         schema:
 *           type: number
 *           example: 1
 *       - name: userId
 *         in: path
 *         required: true
 *         description: ID пользователя
 *         schema:
 *           type: number
 *           example: 5
 *     responses:
 *       200:
 *         description: Успешно получена роль пользователя
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 role:
 *                   type: string
 *                   enum: ["host", "guest"]
 *                   example: "guest"
 *       404:
 *         description: Роль пользователя не найдена
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User role not found"
 *       500:
 *         description: Ошибка сервера при получении роли
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get(
    "/room/:roomId/user/:userId/role",
    controller.getUserRole
)

/**
 * @swagger
 * /room-participants/room/{roomId}/guest/{guestId}/role:
 *   get:
 *     summary: Получить роль гостя в комнате
 *     description: Возвращает роль конкретного гостя в конкретной комнате
 *     tags:
 *       - Room Participants
 *     parameters:
 *       - name: roomId
 *         in: path
 *         required: true
 *         description: ID комнаты
 *         schema:
 *           type: number
 *           example: 1
 *       - name: guestId
 *         in: path
 *         required: true
 *         description: Уникальный ID гостя
 *         schema:
 *           type: string
 *           example: "guest123abc"
 *     responses:
 *       200:
 *         description: Успешно получена роль гостя
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 role:
 *                   type: string
 *                   enum: ["host", "guest"]
 *                   example: "guest"
 *       404:
 *         description: Роль гостя не найдена
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Guest role not found"
 *       500:
 *         description: Ошибка сервера при получении роли
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get(
    "/room/:roomId/guest/:guestId/role",
    controller.getGuestRole
)

/**
 * @swagger
 * /room-participants/room/{roomId}/first:
 *   get:
 *     summary: Получить первого присоединившегося участника
 *     description: Возвращает информацию о первом пользователе, присоединившемся к комнате (обычно это хост)
 *     tags:
 *       - Room Participants
 *     parameters:
 *       - name: roomId
 *         in: path
 *         required: true
 *         description: ID комнаты
 *         schema:
 *           type: number
 *           example: 1
 *     responses:
 *       200:
 *         description: Успешно получена информация о первом участнике
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RoomParticipant'
 *       404:
 *         description: Комната не имеет участников
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "No participants found"
 *       500:
 *         description: Ошибка сервера при получении участника
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get(
    "/room/:roomId/first",
    controller.getFirstJoined
)

export default router
