import { api } from "../config";

interface UserInfo {
    email: string,
    exp: number,
    iat: number,
    id: number,
    name: string

}

export async function getUserInfo(token: string) {
    try {
        const result = await api.get<UserInfo>("/users/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return result
    } catch (error) {
        throw new Error("User Info Error");
        
    }
}