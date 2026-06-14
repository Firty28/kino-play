import type { Room, StatsPlayerMessage, TimerPlayserMessage, SeekMessage } from "../types.ts";
import { WebSocket } from "ws";
import { rooms } from "../websocket.ts";



export function handleSeekPlayer(userData: SeekMessage, ws: WebSocket) {
    const { idRoom, seekTime } = userData.payload;
    const room = rooms[idRoom];
    if (!room) return;

    room.forEach(u => {
        if (u.ws !== ws && u.ws.readyState === WebSocket.OPEN) {
            u.ws.send(JSON.stringify({ type: "SEEK_STATE", seekTime }));
        }
    });
}

export function updatePlayBackPlayer(userData: StatsPlayerMessage, ws: WebSocket) {
    rooms[userData.payload.idRoom]?.forEach((item) => {
        if (item.userEmail !== userData.payload.userEmail) {
            item.ws.send(JSON.stringify({ "type": "PLAYBACK_STATE", "player": userData.payload.statsPlayer }))
            
        }
    })
}


export function updateTimePlayer(userData: TimerPlayserMessage, ws: WebSocket) {
    const { idRoom, userEmail, timer } = userData.payload;

    // Инициализация комнаты, если её нет
    if (!rooms[idRoom]) rooms[idRoom] = [];
    const room = rooms[idRoom];

    // Находим пользователя по ws
    let user = room.find(u => u.ws === ws);

    if (user) {
        // обновляем таймер
        user.timer = timer;
    } else {
        // добавляем нового пользователя с таймером
        room.push({
            userName: userEmail, // можно поставить email как временное имя
            userEmail,
            isHost: false,
            ws,
            timer
        });
    }

    // Отправляем всем пользователям комнаты список остальных с их таймером
    room.forEach(u => {
        if (u.ws.readyState === WebSocket.OPEN) {
            const others = room
                .filter(o => o.ws !== u.ws)
                .map(o => ({
                    userEmail: o.userEmail,
                    timer: o.timer || 0
                }));

            u.ws.send(JSON.stringify({
                type: "TIMER_STATE",
                data: others
            }));
        }
    });
}

const SYNC_CHECK_INTERVAL_MS = 5000;
const MAX_DRIFT_SECONDS = 120;

// Периодически проверяем расхождение времени просмотра у участников
// с хостом и принудительно синхронизируем тех, кто отстал/обогнал слишком сильно
setInterval(() => {
    (Object.values(rooms) as Room[number][]).forEach(room => {
        const host = room.find(u => u.isHost);
        if (!host || host.timer === undefined) return;

        room.forEach(u => {
            if (u.isHost || u.timer === undefined) return;
            if (Math.abs(u.timer - host.timer!) <= MAX_DRIFT_SECONDS) return;
            if (u.ws.readyState !== WebSocket.OPEN) return;

            u.ws.send(JSON.stringify({
                type: "SEEK_STATE",
                seekTime: host.timer
            }));
            u.timer = host.timer;
        });
    });
}, SYNC_CHECK_INTERVAL_MS);