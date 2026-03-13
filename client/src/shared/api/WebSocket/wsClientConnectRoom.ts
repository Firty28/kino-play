import type { UserData } from "./types/types"


export function connectRoom(ws: WebSocket, userData: UserData, role: string) {
    
    const type = role === "host" ? "CREATE_ROOM" : "CONNECT_ROOM"

    const data = JSON.stringify({
        type,
        payload: {
            name: userData.userName,
            email: userData.userEmail,
            idRoom: userData.idRoom
        }
    })

    ws.send(data)
}