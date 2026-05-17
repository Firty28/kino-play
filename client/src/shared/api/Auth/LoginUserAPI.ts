import axios from "axios";
import { api } from "../config";




export async function loginUserApi(email: string, password: string) {
    try {
        const result = await api.post<{message: string, token: string, refreshToken: string}>("/users/login", { email, password })
        return result
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.log(error.response);
            return error.response
        }
    }
}