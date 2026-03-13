import { create } from "zustand";

interface PlayerStore {
    statusPlayback: "pause" | "play";
    timer: number

    setStatusPlayback: (status: "pause" | "play") => void;
    setTimer: (timer: number) => void;
}



export const usePlayerStore = create<PlayerStore>((set) => ({
    timer: 0,
    statusPlayback: "pause",

    setStatusPlayback(status) {
        set({
            statusPlayback: status
        })
    },

    setTimer(timer) {
        set({
            timer: timer
        })
    },
}));

