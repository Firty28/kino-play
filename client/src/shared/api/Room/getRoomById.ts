import { api } from "../config";

interface GetRoomAPI {
    id: number
}

export async function getRoomById({ id }: GetRoomAPI) {
    try {

        const token = localStorage.getItem("token")

        if (!token) {
            throw new Error("User not auth")
        }

        const result = await api.get(`/rooms/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return result

    } catch (error) {
        console.log(error);
        
    }


} 