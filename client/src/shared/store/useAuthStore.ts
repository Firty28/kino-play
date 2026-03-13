import { create } from "zustand";
import { devtools } from "zustand/middleware";


interface AuthState {
    userName: string
    userEmail: string
    isAuth: boolean

    setIsAuth: (content: boolean) => void
    setUserName: (name: string) => void
    setUserEmail: (email: string) => void
}

export const useAuthStore = create<AuthState>()(
    devtools((set) => ({
    userName: "",
    isAuth: false,
    userEmail: "",
    setIsAuth: (content) => {
        set({
            isAuth: content
        })
    },
    setUserName(name) {
        set({
            userName: name
        })
    },
    setUserEmail(email) {
        set({
            userEmail: email
        })
    },
})))