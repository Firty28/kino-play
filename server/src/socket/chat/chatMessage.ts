import { WebSocket } from "ws";
import { rooms } from "../websocket.ts";
import type { ChatMessage } from "../types.ts";

export function handleChatMessage(data: ChatMessage) {
    const currentRoom = rooms[data.payload.idRoom];
    if (!currentRoom) return;

    const outbound = {
        type: "CHAT_MESSAGE",
        message: {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            userName: data.payload.userName,
            userEmail: data.payload.userEmail,
            text: data.payload.message,
            sentAt: new Date().toISOString(),
        }
    };

    currentRoom.forEach((user) => {
        if (user.ws.readyState === WebSocket.OPEN) {
            user.ws.send(JSON.stringify(outbound));
        }
    });
}
