import { getWs } from "@/shared/store/useWebSocketStore"

type StatePlayback = "pause" | "playing"

export function playbackStateWS(state: StatePlayback, userEmail: string, idRoom: number) {
    const ws = getWs()
    
    if (ws) {
        ws.send(JSON.stringify({
            type: "PLAYBACK_STATE",
            payload: {
                userEmail,
                idRoom,
                statsPlayer: state
            }
        }))
    }
}


export function timerStateWS(timer: number, userEmail: string, idRoom: number) {
    const ws = getWs()

    if (ws) {
        ws.send(JSON.stringify({
            type: "TIMER_STATE",
            payload: {
                userEmail,
                idRoom,
                timer: timer
            }
        }))
    }
}

export function seekStateWS(seekTime: number, userEmail: string, idRoom: number) {
    const ws = getWs()

    if (ws) {
        ws.send(JSON.stringify({
            type: "SEEK_STATE",
            payload: {
                userEmail,
                idRoom,
                seekTime
            }
        }))
    }
}