import { z } from "zod/mini";


export interface User {
    email: string,
    name: string,
    time: number,
}

export interface ChatMessage {
    id: string,
    userName: string,
    userEmail: string,
    text: string,
    sentAt: string,
}

export const WSMessageShema = z.discriminatedUnion("type", [
    z.object({
        type: z.literal("CREATE_ROOM"),
        users: z.array(
            z.object({
                userName: z.string(),
                userEmail: z.string(),
            })
        )
    }),
    z.object({
        type: z.literal("CONNECT_ROOM"),
        users: z.array(
            z.object({
                userName: z.string(),
                userEmail: z.string()
            })
        )
    }),
    z.object({
        type: z.literal("USER_LEFT"),
        users: z.array(
            z.object({
                userName: z.string(),
                userEmail: z.string()
            })
        )
    }),
     z.object({
         type: z.literal("PLAYBACK_STATE"),
         player: z.enum(["pause", "playing"])
     }),
    z.object({
        type: z.literal("TIMER_STATE"),
        data: z.array(
            z.object({
                userEmail: z.string(),
                timer: z.number()
            })
        )
    }),
    z.object({
        type: z.literal("CHAT_MESSAGE"),
        message: z.object({
            id: z.string(),
            userName: z.string(),
            userEmail: z.string(),
            text: z.string(),
            sentAt: z.string(),
        })
    }),
     
])
