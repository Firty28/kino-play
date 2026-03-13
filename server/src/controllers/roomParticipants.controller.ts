import { type Request, type Response } from "express";
import { RoomParticipantsService } from "~/services/roomParticipants.service.ts";
import { RoomService } from "~/services/room.service.ts"; 

const roomParticipants = new RoomParticipantsService()
const roomService = new RoomService()

export class RoomParticipantController {

    async create(req: Request, res: Response) {
        try {
    
            const { roomId, userId, guestId, role } = req.body

            if (!userId && !guestId) {
                return res.status(400).json({
                    message: 'Adding error'
                });
            }
            const result = await roomParticipants.createRoomParticipants(roomId, role, userId, guestId)

            res.status(201).json(result)

        } catch (error: any) {
            console.log(error)

            res.status(500).json({
                message: 'Failed to create room',
                error: error.message
            });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id)

            const participant = await roomParticipants.editRoomParticipants(id, req.body)
            return res.json(participant)
        } catch (error) {
            return res.status(404).json({
                message: "Failed to update room participant",
                error: String(error),
            })
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const id = Number(req.params.id)

            const participant = await roomParticipants.removeRoomParticipants(id)
            return res.json(participant)
        } catch (error) {
            return res.status(404).json({
                message: "Failed to delete room participant",
                error: String(error),
            })
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const participants = await roomParticipants.getRoomsParticipantsAll()
            return res.json(participants)
        } catch (error) {
            return res.status(500).json({
                message: "Failed to get room participants",
                error: String(error),
            })
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const id = Number(req.params.id)

            const participant = await roomParticipants.getRoomsParticipantsById(id)
            return res.json(participant)
        } catch (error) {
            return res.status(404).json({
                message: "Room participant not found",
                error: String(error),
            })
        }
    }

    async getUserRole(req: Request, res: Response) {
        try {
            const userId = Number(req.params.userId)
            const roomId = Number(req.params.roomId)

            const role = await roomParticipants.getUserRoleByGuestId(userId, roomId)
            return res.json({ role })
        } catch (error) {
            return res.status(404).json({
                message: "User role not found",
                error: String(error),
            })
        }
    }

    async getGuestRole(req: Request, res: Response) {
        try {
            const guestId = Number(req.params.guestId)
            const roomId = Number(req.params.roomId)

            const role = await roomParticipants.getUserRoleByGuestId(guestId, roomId)
            return res.json({ role })
        } catch (error) {
            return res.status(404).json({
                message: "Guest role not found",
                error: String(error),
            })
        }
    }

    async getFirstJoined(req: Request, res: Response) {
        try {
            const roomId = Number(req.params.roomId)

            const participant = await roomParticipants.getFirstJoined(roomId)
            return res.json(participant)
        } catch (error) {
            return res.status(404).json({
                message: "No participants in room",
                error: String(error),
            })
        }
    }

    // Подключение по invite code
    async connectByInviteCode(req: Request, res: Response) {
        try {
            const inviteCode = req.params.inviteCode
            
            if (!inviteCode || Array.isArray(inviteCode)) {
                throw new Error("Not valid parametrs")
            }

            const roomByInviteCode = await roomService.getRoomByInviteCode(inviteCode)
            
            if (!roomByInviteCode) {
                return res.status(404).json({ message: "Room not faund" })
            }

            if (!req.user) {
                return res.status(403).json({ message: "User not auth" })
            }
            
            const result = await roomParticipants.createRoomParticipants(roomByInviteCode.id, "viewer", req.user?.id, null)
            
            return res.json({ message: "User is connect!", roomId: result?.room_id });


        } catch (error: any) {
            res.status(500).json({
                message: 'Failed to connect room',
                error: error.message
            });
        }
    }

    async getUsers(req: Request, res: Response) {
        try {
            const roomId = Number(req.params.id);

            if (!roomId) {
                return res.status(400).json({
                    message: "Неверный ID комнаты",
                });
            }

            const users = await roomParticipants.getUsersByRoom(roomId);

            return res.json({
                users,
            });
        } catch (error) {
            console.error("Ошибка получения пользователей:", error);

            return res.status(500).json({
                message: "Ошибка сервера",
            });
        }
    }
}
