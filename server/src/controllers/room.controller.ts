import { type Request, type Response } from "express";
import { RoomService } from "~/services/room.service.ts";
import { RoomParticipantsService } from "~/services/roomParticipants.service.ts";
import { isRutubeUrl } from "~/utils/validation.ts";

const roomService = new RoomService()
const roomParticipantService = new RoomParticipantsService()

export class RoomController {
    // Создать комнату
    async create(req: Request, res: Response) {
        try {
            if (!req.user) {
                return res.status(403).json({ message: "User not auth" })
            }

            const { invite_code, name, film_url, is_private } = req.body;

            if (!invite_code || !name || !film_url) {
                return res.status(400).json({
                    message: 'invite_code, name and film_url are required'
                });
            }

            if (!isRutubeUrl(film_url)) {
                return res.status(400).json({
                    message: 'film_url must be a valid RUTUBE video link'
                });
            }

            const room = await roomService.createRoom({
                invite_code,
                name,
                film_url,
                is_private,
            });

            if (!room) {
                return res.status(500).json({ message: "Failed to create room" })
            }

         
            await roomParticipantService.createRoomParticipants(room?.id, "host", req.user.id, null)

            res.status(201).json(room);
        } catch (error: any) {
            console.error('RoomController create error:', error);

            if (error.message.includes('already exists')) {
                return res.status(409).json({ message: error.message });
            }

            res.status(500).json({
                message: 'Failed to create room',
                error: error.message
            });
        }
    }

    // Получить все комнаты
    async getAll(req: Request, res: Response) {
        try {
            const rooms = await roomService.getAllRooms();
            res.json(rooms);
        } catch (error: any) {
            console.error('RoomController getAll error:', error);
            res.status(500).json({
                message: 'Failed to get rooms',
                error: error.message
            });
        }
    }

    // Получить комнату по ID
    async getById(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);

            if (!id || isNaN(id)) {
                return res.status(400).json({ message: 'Invalid room ID' });
            }

            const room = await roomService.getRoomById(id);
            res.json(room);
        } catch (error: any) {
            console.error('RoomController getById error:', error);
            if (error.message === 'Room not found') {
                return res.status(404).json({ message: error.message });
            }
            res.status(500).json({
                message: 'Failed to get room',
                error: error.message
            });
        }
    }

    // Обновить комнату
    async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const { name, film_url, is_private } = req.body;

            if (!id || isNaN(id)) {
                return res.status(400).json({ message: 'Invalid room ID' });
            }

            if (!name || !film_url || is_private === undefined) {
                return res.status(400).json({
                    message: 'name, film_url and is_private are required'
                });
            }

            if (!isRutubeUrl(film_url)) {
                return res.status(400).json({
                    message: 'film_url must be a valid RUTUBE video link'
                });
            }

            const updatedRoom = await roomService.updateRoom(id, {
                name,
                film_url,
                is_private,
            });

            res.json(updatedRoom);
        } catch (error: any) {
            console.error('RoomController update error:', error);

            if (error.message === 'Room not found') {
                return res.status(404).json({ message: error.message });
            }

            res.status(500).json({
                message: 'Failed to update room',
                error: error.message
            });
        }
    }

    // Удалить комнату
    async delete(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);

            if (!id || isNaN(id)) {
                return res.status(400).json({ message: 'Invalid room ID' });
            }

            const deletedRoom = await roomService.removeRoom(id);

            res.json({
                message: 'Room deleted successfully',
                room: deletedRoom
            });
        } catch (error: any) {
            console.error('RoomController delete error:', error);

            if (error.message === 'Room not found') {
                return res.status(404).json({ message: error.message });
            }

            res.status(500).json({
                message: 'Failed to delete room',
                error: error.message
            });
        }
    }
}