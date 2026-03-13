import { create } from "zustand";
import { persist } from "zustand/middleware";

interface RoomState {
    idRoom: number;
    inviteCode: number;
    name: string;
    filmUrl: string;

    setIdRoom: (id: number) => void;
    setInviteCode: (code: number) => void;
    setName: (name: string) => void;
    setFilmUrl: (url: string) => void;
}

export const useRoomStore = create<RoomState>()(
    persist(
        (set) => ({
            idRoom: 0,
            inviteCode: 0,
            name: "",
            filmUrl: "",

            setIdRoom: (id) => set({ idRoom: id }),

            setInviteCode: (code) => set({ inviteCode: code }),

            setName: (name) => set({ name }),

            setFilmUrl: (url) => set({ filmUrl: url }),
        }),
        {
            name: "room-storage", // ключ в localStorage
        }
    )
);
