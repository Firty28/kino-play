import type { Room, CreateRoomMessage, ConnectRoomMessage } from "../types.ts";
import { WebSocket } from "ws";
import { rooms as room } from "../websocket.ts";


export function connectHost(userData: CreateRoomMessage, ws: WebSocket) {
    if (!room[userData.payload.idRoom]) {
        room[userData.payload.idRoom] = []
    }

    const currentRoom = room[userData.payload.idRoom]
    const userExists = currentRoom?.some(u => u.userEmail === userData.payload.email)

    if (userExists) {
        const user = currentRoom?.find(u => u.userEmail === userData.payload.email)!
        user.ws = ws
    } else {
        currentRoom?.push({ userName: userData.payload.name, userEmail: userData.payload.email, ws })
    }

    const roomClient = currentRoom?.map(item => ({ userName: item.userName, userEmail: item.userEmail }))
    return { room, roomClient }
}



export function connetViewe(userData: ConnectRoomMessage, ws: WebSocket) {
    const currentRoom = room[userData.payload.idRoom]
    const userIsAdded = currentRoom?.some(item => item.userName === userData.payload.name)
    
    if (userIsAdded) {
        const user = currentRoom?.find(u => u.userName === userData.payload.name)!
        user.ws = ws
    } else {
        currentRoom?.push({ userName: userData.payload.name, userEmail: userData.payload.email, ws })
    }
    const roomClient = currentRoom?.map((item) => ({ userName: item.userName, userEmail: item.userEmail }))

    currentRoom?.forEach( item => {
        if (item.ws !== ws && item.ws.readyState === WebSocket.OPEN) {
            item.ws.send(JSON.stringify({
                type: "CONNECT_ROOM",
                users: roomClient
            }))
        }
        
    } )
    

    return { room, roomClient }
}


export function closedUser(userData: ConnectRoomMessage, ws: WebSocket) {
    const currentRoom = room[userData.payload.idRoom]

    const result = currentRoom?.filter((user) => user.ws !== ws)
    return result
}