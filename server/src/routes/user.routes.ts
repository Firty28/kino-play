import { Router, type Request, type Response } from "express"
import { UserController } from "~/controllers/user.controller.js" 
import { auth } from "~/middlewares/auth.middleware.ts"


const router = Router()

const controller = new UserController()

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Получить всех пользователей
 *     description: Возвращает список всех зарегистрированных пользователей. Требуется аутентификация.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Успешно получен список пользователей
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       401:
 *         description: Ошибка аутентификации. Требуется валидный JWT токен
 *       500:
 *         description: Ошибка сервера при получении пользователей
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/", auth, controller.getAllUsers)

router.get("/me", auth, controller.getInfo)

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Получить пользователя по ID
 *     description: Возвращает информацию об одном пользователе по его идентификатору
 *     tags:
 *       - Users
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Уникальный идентификатор пользователя
 *         schema:
 *           type: number
 *           example: 1
 *     responses:
 *       200:
 *         description: Успешно получена информация пользователя
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       404:
 *         description: Пользователь не найден
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User not found"
 *       500:
 *         description: Ошибка сервера при получении пользователя
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/:id", controller.getByIdUser)

/**
 * @swagger
 * /users/registration:
 *   post:
 *     summary: Регистрация нового пользователя
 *     description: Создает новый аккаунт пользователя с указанными учетными данными. Email должен быть уникален.
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Имя пользователя
 *                 example: "John Doe"
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Электронная почта пользователя (должна быть уникальной)
 *                 example: "john@example.com"
 *               password:
 *                 type: string
 *                 format: password
 *                 description: Пароль (минимум 6 символов рекомендуется)
 *                 example: "securePassword123"
 *               avatar_url:
 *                 type: string
 *                 nullable: true
 *                 description: URL аватара пользователя (опционально)
 *                 example: "https://example.com/avatar.jpg"
 *             required:
 *               - name
 *               - email
 *               - password
 *     responses:
 *       201:
 *         description: Пользователь успешно зарегистрирован
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Ошибка валидации данных
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing required fields"
 *       409:
 *         description: Email уже используется
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Email ispolzuetsa"
 *       500:
 *         description: Ошибка сервера при создании пользователя
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post("/refresh", controller.refresh)

router.post("/registration", controller.create)

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Вход пользователя в систему
 *     description: Проверяет учетные данные пользователя и возвращает JWT токен для аутентификации
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Email пользователя
 *                 example: "john@example.com"
 *               password:
 *                 type: string
 *                 format: password
 *                 description: Пароль пользователя
 *                 example: "securePassword123"
 *             required:
 *               - email
 *               - password
 *     responses:
 *       200:
 *         description: Успешный вход. Возвращен JWT токен
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       401:
 *         description: Неверные учетные данные
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Invalid credentials"
 *       500:
 *         description: Ошибка сервера при входе
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post("/login", controller.login)

/**
 * @swagger
 * /users/delete:
 *   delete:
 *     summary: Удалить пользователя
 *     description: Удаляет пользователя по переданному ID. Требуется быть авторизованным.
 *     tags:
 *       - Users
 *     parameters:
 *       - name: id
 *         in: query
 *         required: true
 *         description: ID пользователя для удаления
 *         schema:
 *           type: number
 *           example: 1
 *     responses:
 *       204:
 *         description: Пользователь успешно удален
 *       404:
 *         description: Пользователь не найден
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User not found"
 *       500:
 *         description: Ошибка сервера при удалении пользователя
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete("/delete", controller.delete)

/**
 * @swagger
 * /users/edit:
 *   put:
 *     summary: Обновить данные пользователя
 *     description: Обновляет профильные данные пользователя (имя, аватар и т.д.)
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                 type: number
 *                 description: ID пользователя для обновления
 *                 example: 1
 *               name:
 *                 type: string
 *                 description: Новое имя пользователя
 *                 example: "Jane Doe"
 *               avatar_url:
 *                 type: string
 *                 description: Новый URL аватара
 *                 example: "https://example.com/new-avatar.jpg"
 *     responses:
 *       200:
 *         description: Данные пользователя успешно обновлены
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       404:
 *         description: Пользователь не найден
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User not found"
 *       500:
 *         description: Ошибка сервера при обновлении пользователя
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put("/edit", controller.update)

/**
 * @swagger
 * /users/change/password/{id}:
 *   put:
 *     summary: Изменить пароль пользователя
 *     description: Позволяет пользователю изменить свой пароль. Требуется указать старый и новый пароль.
 *     tags:
 *       - Users
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID пользователя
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
 *               oldPassword:
 *                 type: string
 *                 format: password
 *                 description: Текущий пароль
 *                 example: "oldPassword123"
 *               newPassword:
 *                 type: string
 *                 format: password
 *                 description: Новый пароль
 *                 example: "newPassword123"
 *             required:
 *               - oldPassword
 *               - newPassword
 *     responses:
 *       200:
 *         description: Пароль успешно изменен
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Password changed successfully"
 *       401:
 *         description: Неверный текущий пароль
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Invalid password"
 *       404:
 *         description: Пользователь не найден
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User not found"
 *       500:
 *         description: Ошибка сервера при изменении пароля
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put("/change/password/:id", controller.changePassword)




export default router