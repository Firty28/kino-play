import { eq } from "drizzle-orm"
import { db } from "~/index.js"
import { RoomsTable } from "~/models/rooms.schema.ts" 


export class RoomService {

    async createRoom(data: {
        invite_code: string;
        name: string;
        film_url: string;
        is_private?: boolean;
    }) {
        try {
            const [room] = await db
                .insert(RoomsTable)
                .values({
                    invite_code: data.invite_code,
                    name: data.name,
                    film_url: data.film_url,
                    is_private: data.is_private ?? false,
                })
                .returning();

            return room;
        } catch (error: any) {
            if (error.code === "23505") {
                throw new Error("Room with this invite_code already exists");
            }

            throw new Error("Failed to create room");
        }
    }

    async removeRoom(id: number) {
        try {
            const [deletedRoom] = await db
                .delete(RoomsTable)
                .where(eq(RoomsTable.id, id))
                .returning();

            if (!deletedRoom) {
                throw new Error("Room not found");
            }

            return deletedRoom;
        } catch (error) {
            if (error instanceof Error) {
                throw error;
            }

            throw new Error("Failed to remove room");
        }
    }

    async updateRoom(
        id: number,
        data: {
            name: string;
            film_url: string;
            is_private: boolean;
        }
    ) {
        try {
            const [updatedRoom] = await db
                .update(RoomsTable)
                .set(data)
                .where(eq(RoomsTable.id, id))
                .returning();

            if (!updatedRoom) {
                throw new Error("Room not found");
            }

            return updatedRoom;
        } catch (error) {
            if (error instanceof Error) {
                throw error;
            }

            throw new Error("Failed to update room");
        }
    }

    async getRoomById(id: number) {
        try {
            const [room] = await db.select().from(RoomsTable).where(eq(RoomsTable.id, id));

            if (!room) {
                throw new Error("Room not found");
            }

            return room;
        } catch (error) {
            if (error instanceof Error) {
                throw error;
            }

            throw new Error("Failed to get room");
        }
    }

    async getAllRooms() {
        try {
            const rooms = await db.select().from(RoomsTable);
            return rooms;
        } catch (error) {
            throw new Error("Failed to get rooms");
        }
    }

    async getRoomByInviteCode(inviteCode: string) {
        try {
            const rooms = await db.select().from(RoomsTable).where(eq(RoomsTable.invite_code, inviteCode)).limit(1)
            return rooms[0]
        } catch (error) {
            throw new Error("Failed to get rooms by invite code");
        }
    }

    

}