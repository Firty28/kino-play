import { api } from "../config";

interface CreateRoomAPI {
    name: string,
    inviteCode: string,
    filmUrl: string,
    isPrivate?: boolean
}

export async function createRoomApi({ name, filmUrl, inviteCode, isPrivate = false }: CreateRoomAPI) {
    try {

        const token = localStorage.getItem("token")

        if (!token) {
            throw new Error("User not auth")
        }

        const result = await api.post("/rooms/create", {
            name, invite_code: inviteCode, film_url: filmUrl, is_private: isPrivate
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return result

    } catch (error) {
        console.log(error);
        
    }


} 