import { WebSocket, WebSocketServer } from "ws"; 
import { type Room, type WSMessage, WSMessageSchema } from "./types.ts"
import { connectHost, connetViewe } from "./connect/connectUser.ts";
import { updatePlayBackPlayer, updateTimePlayer, handleSeekPlayer } from "./player/playerStats.ts";
import { handleChatMessage } from "./chat/chatMessage.ts";
import { Server } from "http";


const clients: WebSocket[] = []
export const rooms: Room = {}


export function WebSockerInit(server: Server) {
    const wss = new WebSocketServer({ server, path: "/ws" });

    wss.on('connection', (ws) => {
        console.log("Client Connect");
        
        ws.on('message', (msg) => messageWS(msg, ws));
        ws.on('close', (id) => closeConnectWS(ws))
            
    });

}

function messageWS(message: WebSocket.RawData, ws: WebSocket) {
    let parsed: unknown
    try {
        parsed = JSON.parse(message.toString())
    } catch {
        return
    }

    const parse = WSMessageSchema.safeParse(parsed)

    if (parse.success) {
        let result
        const data = parse.data
        switch (data.type) {
            case "CREATE_ROOM":
                result = connectHost(data, ws)
                if (result) {
                    ws.send(JSON.stringify({
                        type: "CREATE_ROOM",
                        users: result.roomClient
                    }))
                }
                break
            case "CONNECT_ROOM":
                result = connetViewe(data, ws)
                if (result) {
                    ws.send(JSON.stringify({
                        type: "CONNECT_ROOM",
                        users: result.roomClient
                    }))
                }
                break
            case "PLAYBACK_STATE":
                updatePlayBackPlayer(data, ws)
                break
            case "TIMER_STATE":
                updateTimePlayer(data, ws)
                break
            case "SEEK_STATE":
                handleSeekPlayer(data, ws)
                break
            case "CHAT_MESSAGE":
                handleChatMessage(data)
                break
        }
    }
}

function closeConnectWS(ws: WebSocket) {
    clients.splice(clients.indexOf(ws), 1)

    Object.keys(rooms).forEach((roomId) => {
        const id = Number(roomId)
        const currentRoom = rooms[id]

        if (!currentRoom) return

        const leavingUser = currentRoom.find(u => u.ws === ws)

        rooms[id] = currentRoom.filter(u => u.ws !== ws)

        if (rooms[id].length === 0) {
            delete rooms[id]
            return
        }

        if (leavingUser?.isHost) {
            const newHost = rooms[id][rooms[id].length - 1]
            if (newHost) newHost.isHost = true
        }

        rooms[id].forEach(item => {
            if (item.ws.readyState === WebSocket.OPEN) {
                item.ws.send(JSON.stringify({
                    type: "USER_LEFT",
                    users: rooms[id]?.map(u => ({ userName: u.userName, userEmail: u.userEmail, isHost: u.isHost }))
                }))
            }
        })
    })
}

