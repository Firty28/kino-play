import { getWs } from "@/shared/store/useWebSocketStore";

export function sendChatMessage(
    message: string,
    userName: string,
    userEmail: string,
    idRoom: number
) {
    const ws = getWs();

    if (!ws || ws.readyState !== WebSocket.OPEN) return;

    ws.send(JSON.stringify({
        type: "CHAT_MESSAGE",
        payload: {
            idRoom,
            userName,
            userEmail,
            message
        }
    }));
}
