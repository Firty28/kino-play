import { z } from "zod";
import type { WebSocket } from "ws";

export const WSMessageSchema = z.discriminatedUnion("type", [
    z.object({
        type: z.literal("CREATE_ROOM"),
        payload: z.object({
            name: z.string(),
            email: z.string(),
            idRoom: z.number()
        })
    }),
    z.object({
        type: z.literal("CONNECT_ROOM"),
        payload: z.object({
            name: z.string(),
            email: z.string(),
            idRoom: z.number()
        })
    }),
    z.object({
        type: z.literal("PLAYBACK_STATE"),
        payload: z.object({
            userEmail: z.string(),
            idRoom: z.number(),
            statsPlayer: z.enum(["pause", "playing"])
        })
    }),
    z.object({
        type: z.literal("TIMER_STATE"),
        payload: z.object({
            userEmail: z.string(),
            idRoom: z.number(),
            timer: z.number()
        })
    }),
    z.object({
        type: z.literal("SEEK_STATE"),
        payload: z.object({
            userEmail: z.string(),
            idRoom: z.number(),
            seekTime: z.number()
        })
    }),
    z.object({
        type: z.literal("CHAT_MESSAGE"),
        payload: z.object({
            idRoom: z.number(),
            userName: z.string(),
            userEmail: z.string(),
            message: z.string().min(1)
        })
    }),
])

export type WSMessage = z.infer<typeof WSMessageSchema>

export type CreateRoomMessage = Extract<WSMessage, { type: "CREATE_ROOM" }>
export type ConnectRoomMessage = Extract<WSMessage, { type: "CONNECT_ROOM" }>
export type StatsPlayerMessage = Extract<WSMessage, { type: "PLAYBACK_STATE" }>
export type TimerPlayserMessage = Extract<WSMessage, { type: "TIMER_STATE" }>
export type SeekMessage = Extract<WSMessage, { type: "SEEK_STATE" }>
export type ChatMessage = Extract<WSMessage, { type: "CHAT_MESSAGE" }>

export interface Room {
    [key: number]: {
        userName: string,
        userEmail: string,
        isHost: boolean,
        ws: WebSocket,
        timer?: number
    }[]
}
