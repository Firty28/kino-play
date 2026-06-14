import axios from "axios"
import { api } from "../config"

interface IUserData {
    name: string
    email: string
    password: string

}

interface IRegisterResponse {
    id: number
    name: string
    email: string
    avatar_url: string | null
    token: string
    refreshToken: string
}

export async function registerUserApi({ name, email, password }: IUserData) {
    try {
        const user = await api.post<IRegisterResponse>(`/users/registration`, {name, email, password})
        return user
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.log(error.response);
            return error.response
        }
    }

}