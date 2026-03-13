import axios from "axios"
import { api } from "../config"

interface IUserData {
    name: string
    email: string
    password: string

}

export async function registerUserApi({ name, email, password }: IUserData) {
    try {
        const user = await api.post<IUserData>(`/users/registration`, {name, email, password})
        return user
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.log(error.response);
            return error.response
        }
    }

}