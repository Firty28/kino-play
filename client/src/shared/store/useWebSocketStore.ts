import { create } from "zustand";

interface WebSocketStore {
    webSocket: WebSocket | null;
    setWebSocket: (ws: WebSocket) => void;
}

export const useWebSocketStore = create<WebSocketStore>((set) => ({
    webSocket: null,
    setWebSocket(ws) {
        set({ 
            webSocket: ws
        })
    },
}));


export const getWs = () => useWebSocketStore.getState().webSocket