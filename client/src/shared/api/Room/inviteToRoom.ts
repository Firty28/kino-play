import { api } from "../config";

interface InviteRoomAPI {
    inviteCode: number
}

export async function inviteToRoom({ inviteCode }: InviteRoomAPI) {
    try {

        const token = localStorage.getItem("token")

        if (!token) {
            throw new Error("User not auth")
        }

        const result = await api.get(`/roomparticipant/invite/${inviteCode}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return result

    } catch (error) {
        console.log(error);
    }


} 