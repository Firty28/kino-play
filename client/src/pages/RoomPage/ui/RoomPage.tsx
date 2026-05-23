import styles from "./roomPage.module.css";
import { useRoomStore } from "@/shared/store/useRoomStore";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { VideoPlayer } from "@/widgets/VideoPlayer";
import { getRutubeId } from "@/shared/lib";
import { useAuthStore } from "@/shared/store/useAuthStore";
import { useShallow } from "zustand/shallow";
import { useLocation } from "react-router-dom";
import { type ChatMessage, type User, WSMessageShema } from "../types/types";
import { connectRoom, sendChatMessage } from "@/shared/api";
import { useWebSocketStore } from "@/shared/store/useWebSocketStore";
import { usePlayerStore } from "@/shared/store/usePlayerStore";
import { UsersInRoom } from "@/widgets/UsersInRoom";


// const WEBSOCKET_URL = import.meta.env.VITE_WEBSOCKET_URL


export const RoomPage = () => {
    
    const [users, setUsers] = useState<User[]>([])
    const setWebSocket = useWebSocketStore( s => s.setWebSocket )
    const inviteCode = useRoomStore( s => s.inviteCode )
    const idRoom = useRoomStore(s => s.idRoom)
    const setPlayback = usePlayerStore( s => s.setStatusPlayback )
    const localTimer = usePlayerStore(s => s.timer)
    const filmURL = useRoomStore(s => s.filmUrl)
    const location = useLocation()
    const { userName, userEmail } = useAuthStore(
        useShallow(s => ({ userName: s.userName, userEmail: s.userEmail }))
    )
    const isHost = location.state?.role === "host"
    const [filmID, setFilmID] = useState<string | null>(null)
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
    const [chatInput, setChatInput] = useState("")
    const chatListRef = useRef<HTMLDivElement | null>(null)
    const [clickIniveStatus, setClickInviteStatus] = useState(false)
    const [remoteSeek, setRemoteSeek] = useState<number | null>(null)
    const [isPlayerLoading, setIsPlayerLoading] = useState(true)
    
    useLayoutEffect(() => {
        if (!userName || !userEmail) return
        
        const protocol = window.location.protocol === "https:" ? "wss" : "ws";
        const host = window.location.host;
        const ws = new WebSocket(`${protocol}://${host}/ws`);
        setWebSocket(ws)
        
        console.log("BABABBA")
        
        const updateUsers = (incoming: { userName: string; userEmail: string; isHost: boolean }[]) => {
            setUsers(prev => {
                const merged = incoming.map(u => {
                    const existing = prev.find(p => p.email === u.userEmail)
                    return existing
                        ? { ...existing, isHost: u.isHost }
                        : { name: u.userName, email: u.userEmail, time: 0, isHost: u.isHost }
                })
                return merged
            })
        }

        const applyTimers = (
            current: User[],
            incoming: { userEmail: string; timer: number }[]
        ) => {
            const timersByEmail = new Map(incoming.map(item => [item.userEmail, item.timer]))
            return current.map(user => {
                const timer = timersByEmail.get(user.email)
                if (timer !== undefined) return { ...user, time: timer }
                if (user.email === userEmail) return { ...user, time: localTimer }
                return user
            })
        }
        console.log(
            ws.readyState
        );
        
        ws.onopen = () => {
            
            connectRoom(ws, { idRoom, userEmail, userName }, location.state.role)
        }

       

        ws.onerror = () => {
            console.log("error");  
        }

        ws.onmessage = (ev: MessageEvent) => {
            // console.log(ev.data);
            
            const parsedMessage = WSMessageShema.safeParse(JSON.parse(ev.data))

            if (parsedMessage.success) {
                const data = parsedMessage.data
                
                switch (data.type) {
                    case "CREATE_ROOM":
                    case "CONNECT_ROOM":
                        updateUsers(data.users)
                        break;
                    case "USER_LEFT":
                        updateUsers(data.users)
                        break;
                    case "PLAYBACK_STATE":
                        if (data.player === 'playing') {
                            setPlayback("play")
                        } else {
                            setPlayback(data.player)
                        }
                        break
                    case "TIMER_STATE":
                        setUsers(prev => applyTimers(prev, data.data))
                        break
                    case "SEEK_STATE":
                        setRemoteSeek(data.seekTime)
                        break
                    case "CHAT_MESSAGE":
                        setChatMessages(prev => [...prev, data.message])
                        break
                        
                }
            }
        }

        setFilmID(getRutubeId(filmURL))

        return () => {
            console.log("WebSocket close");
            ws.close()
        }

    }, [userName, userEmail, idRoom])

    useEffect(() => {
        const list = chatListRef.current
        if (list) list.scrollTop = list.scrollHeight
    }, [chatMessages.length])

    function copyURL() {
        setClickInviteStatus(true)
        navigator.clipboard.writeText(`${window.location.origin}/room/invite/` + inviteCode)

        setTimeout(() => {
            setClickInviteStatus(false)
        }, 2000)
    }

    const usersWithLocalTime = users.map(user =>
        user.email === userEmail ? { ...user, time: localTimer } : user
    )

    const onSendMessage = () => {
        const trimmed = chatInput.trim()
        if (!trimmed || !userName || !userEmail) return
        sendChatMessage(trimmed, userName, userEmail, idRoom)
        setChatInput("")
    }

    return (
        <div className={styles.wrapper}>
            <div className={styles.playerArea}>
                <div className={styles.player}>
                    {filmID ? (
                        <>
                            {isPlayerLoading && (
                                <div className={styles.playerLoader}>
                                    <span className={styles.playerSpinner} />
                                </div>
                            )}
                            <VideoPlayer
                                src={filmID}
                                isHost={isHost}
                                remoteSeek={remoteSeek}
                                onLoad={() => setIsPlayerLoading(false)}
                            />
                        </>
                    ) : (
                        <p>Не удалось загрузить видео</p>
                    )}
                </div>
            </div>

            <div className={styles.rightArea}>

                <div className={styles.usersBlock}>
                    <h3 className={styles.title}>Пользователи <button className={styles.btnInvite} onClick={copyURL}>
                        <span>+</span>
                        </button>
                        {clickIniveStatus && <span className={styles.copyMessagae}>Ссылка скопирована</span>}
                    </h3>
                    <UsersInRoom users={usersWithLocalTime}/>
                </div>

                <div className={styles.chatBlock}>
                    <h3 className={styles.title}>Чат</h3>

                    <div className={styles.chatMessages} ref={chatListRef}>
                        {chatMessages.map(message => {
                            const isOwn = message.userEmail === userEmail
                            const time = new Date(message.sentAt).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                            })
                            return (
                                <div
                                    key={message.id}
                                    className={`${styles.messageRow} ${isOwn ? styles.messageRowOwn : styles.messageRowOther}`}
                                >
                                    <div
                                        className={`${styles.messageBubble} ${isOwn ? styles.messageOwn : styles.messageOther}`}
                                    >
                                        <div className={styles.messageHeader}>
                                            <span className={styles.messageAuthor}>{message.userName}</span>
                                            <span className={styles.messageTime}>{time}</span>
                                        </div>
                                        <div className={styles.messageText}>{message.text}</div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    <div className={styles.chatInputArea}>
                        <input
                            className={styles.chatInput}
                            type="text"
                            placeholder="Написать сообщение..."
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") onSendMessage()
                            }}
                        />
                        <button className={styles.sendButton} onClick={onSendMessage}>
                            Отправить
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};
