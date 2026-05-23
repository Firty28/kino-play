import { playbackStateWS, seekStateWS, timerStateWS } from "@/shared/api";
import { useAuthStore } from "@/shared/store/useAuthStore";
import { usePlayerStore } from "@/shared/store/usePlayerStore";
import { useRoomStore } from "@/shared/store/useRoomStore";
import { useEffect, useRef } from "react";

interface VideoPlayerProps {
    src: string
    isHost: boolean
    remoteSeek: number | null
    onLoad?: () => void
}

export const VideoPlayer = ({ src, isHost, remoteSeek, onLoad }: VideoPlayerProps) => {

    const userEmail = useAuthStore(state => state.userEmail)
    const roomId = useRoomStore(state => state.idRoom)
    const statusPlayback = usePlayerStore(state => state.statusPlayback)
    const setTimer = usePlayerStore(state => state.setTimer)

    const player = useRef<HTMLIFrameElement | null>(null)
    const timerRef = useRef(0)

    useEffect(() => {

        const handler = (event: MessageEvent) => {

            let message

            try {
                message = typeof event.data === "string"
                    ? JSON.parse(event.data)
                    : event.data
            } catch {
                return
            }

            switch (message.type) {

                case "player:changeState":
                    if (message.data.state === "playing" || message.data.state === "pause") {
                        playbackStateWS(message.data.state, userEmail, roomId)
                    }
                    break

                case "player:currentTime": {
                    const time = Math.floor(message.data.time)

                    if (time !== timerRef.current) {
                        const isSeeked = Math.abs(time - timerRef.current) > 2
                        timerRef.current = time

                        setTimer(time)
                        timerStateWS(time, userEmail, roomId)

                        if (isHost && isSeeked) {
                            seekStateWS(time, userEmail, roomId)
                        }
                    }
                    break
                }
            }

        }

        window.addEventListener("message", handler)

        return () => window.removeEventListener("message", handler)

    }, [userEmail, roomId])

    useEffect(() => {
        if (player.current) {
            player.current.contentWindow?.postMessage(JSON.stringify({
                type: `player:${statusPlayback}`,
                data: {}
            }), "*")
        }
    }, [statusPlayback])

    useEffect(() => {
        if (!isHost && remoteSeek !== null && player.current) {
            player.current.contentWindow?.postMessage(JSON.stringify({
                type: "player:setCurrentTime",
                data: { time: remoteSeek }
            }), "*")
        }
    }, [remoteSeek])

    return (
        <iframe
            ref={player}
            id="my-player"
            width="100%"
            height="100%"
            src={`https://rutube.ru/play/embed/${src}/`}
            frameBorder="0"
            allowFullScreen
            title="Rutube Player"
            onLoad={onLoad}
        />
    )
}