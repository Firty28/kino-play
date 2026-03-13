import { eq, asc, and } from "drizzle-orm";
import { db } from "~/index.js";
import { type NewRoomParticipantsTableType , RoomParticipantsTable, UsersTable} from "~/models/user.schema.ts";
import { roleEnum } from "~/models/user.schema.ts";


export class RoomParticipantsService {

    async getRoomsParticipantsById(id: number) {
        try {
            const [participant] = await db
                .select()
                .from(RoomParticipantsTable)
                .where(eq(RoomParticipantsTable.id, id))

            if (!participant) {
                throw new Error("RoomParticipant not found")
            }

            return participant
        } catch (error) {
            throw new Error(`RoomParticipant getById error: ${error}`)
        }
    }


    async getRoomsParticipantsAll() {
        try {
            return await db
                .select()
                .from(RoomParticipantsTable)
        } catch (error) {
            throw new Error(`RoomParticipant getAll error: ${error}`)
        }
    }

    async createRoomParticipants(roomId: number, role: typeof roleEnum.enumValues[number], userId: number | null, guestId: number | null) {
        try {

            if (!userId && !guestId ) {
                throw new Error("Adding error service")
            }

            const [room] = await db.insert(RoomParticipantsTable).values({
                user_id: userId,
                guest_id: guestId,
                room_id: roomId,
                role: role
            }).returning()

            return room

        } catch (error) {
            throw new Error("CreateRoomParticipants Failed")
        }
    }

    async editRoomParticipants(id: number, data: Partial<NewRoomParticipantsTableType>) {
        try {
            const [updated] = await db
                .update(RoomParticipantsTable)
                .set(data)
                .where(eq(RoomParticipantsTable.id, id))
                .returning()

            if (!updated) {
                throw new Error("RoomParticipant not found")
            }

            return updated
        } catch (error) {
            throw new Error(`RoomParticipant update error: ${error}`)
        }
    }

    async removeRoomParticipants(id: number) {
        try {
            const [deleted] = await db
                .delete(RoomParticipantsTable)
                .where(eq(RoomParticipantsTable.id, id))
                .returning()

            if (!deleted) {
                throw new Error("RoomParticipant not found")
            }

            return deleted
        } catch (error) {
            throw new Error(`RoomParticipant delete error: ${error}`)
        }
    }

    async getUserRoleByUserId(userId: number, roomId: number) {
        try {
            const [participant] = await db
                .select({
                    role: RoomParticipantsTable.role,
                })
                .from(RoomParticipantsTable)
                .where(
                    and(
                        eq(RoomParticipantsTable.user_id, userId),
                        eq(RoomParticipantsTable.room_id, roomId),
                    )
                )

            if (!participant) {
                throw new Error("User not found in room")
            }

            return participant.role
        } catch (error) {
            throw new Error(`RoomParticipant getUserRoleByUserId error: ${error}`)
        }
    }

    async getUserRoleByGuestId(guestId: number, roomId: number) {
        try {
            const [participant] = await db
                .select({
                    role: RoomParticipantsTable.role,
                })
                .from(RoomParticipantsTable)
                .where(
                    and(
                        eq(RoomParticipantsTable.guest_id, guestId),
                        eq(RoomParticipantsTable.room_id, roomId),
                    )
                )
            if (!participant) {
                throw new Error("Guest not found in room")
            }

            return participant.role
        } catch (error) {
            throw new Error(`RoomParticipant getUserRoleByGuestId error: ${error}`)
        }
    }

    async getFirstJoined(roomId: number) {
        try {
            const [participant] = await db
                .select()
                .from(RoomParticipantsTable)
                .where(eq(RoomParticipantsTable.room_id, roomId))
                .orderBy(asc(RoomParticipantsTable.joined_at))
                .limit(1)

            if (!participant) {
                throw new Error("No participants in room")
            }

            return participant
        } catch (error) {
            throw new Error(`RoomParticipant getFirstJoined error: ${error}`)
        }
    }

    async getUsersByRoom(roomId: number) {
        const users = await db
            .select({
                id: UsersTable.id,
                name: UsersTable.name,
                email: UsersTable.email,
            })
            .from(RoomParticipantsTable)
            .innerJoin(
                UsersTable,
                eq(RoomParticipantsTable.user_id, UsersTable.id)
            )
            .where(eq(RoomParticipantsTable.room_id, roomId));

        return users;
    }

}