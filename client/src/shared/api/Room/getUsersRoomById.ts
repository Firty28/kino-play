import { api } from "../config";

interface GetUsersAPI {
    id: number
}

export async function getUserRoomById({ id }: GetUsersAPI) {
    try {

        const token = localStorage.getItem("token")

        if (!token) {
            throw new Error("User not auth")
        }

        const result = await api.get(`/roomparticipant/${id}/users`, {
            headers: {
                Authorization: `Barer ${token}`
            }
        })

        return result

    } catch (error) {
        console.log(error);
        
    }


} 