import { inviteToRoom, getRoomById } from "@/shared/api";
import { useAuthStore } from "@/shared/store/useAuthStore";
import { useRoomStore } from "@/shared/store/useRoomStore";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AuthModal } from "@/features/Auth";
import styles from "./redirect.module.css"

export const Redirect = () => {

    const navigate = useNavigate()
    const { id } = useParams() 
    const isAuth = useAuthStore( s => s.isAuth )
    const store = useRoomStore( s => s )

    useEffect(() => {
        async function inviteRoom() {
            try {
                if (!id) {
                    return null
                }
                const respInvite = await inviteToRoom({ inviteCode: Number(id) })
                if (respInvite?.status == 200) {
                    const respRoom = await getRoomById({ id: respInvite.data.roomId })
                    if (respRoom?.data.length > 0) {
                        store.setFilmUrl(respRoom?.data[0].film_url)   
                        store.setIdRoom(respRoom?.data[0].id)   
                        store.setName(respRoom?.data[0].name)   
                        store.setInviteCode(respRoom?.data[0].invite_code)   

                        navigate(`/room/${id}`, { state: { role: "viewer" } })
                    } else {
                        console.log("Нет такой комнаты");
                        
                    }
                    
                } else {
                    console.log("Код приглашения не действителен");
                    
                }
            } catch (error) {
                
            }
            
        }

        inviteRoom()
    }, [isAuth])

    return (
        <div className={styles.redirectPage}>
            <div className={styles.container}>
            {isAuth ? 
                <h1>Перенаправление в команту</h1> 
                :
                    <>
                    <div className={styles.text}>
                        <h2>Требуется регистрация</h2>

                        <div>
                            Для подключения в комнату требуется регистрация
                        </div>
                    </div>
                    <div className={styles.form}>
                        <AuthModal/>
                    </div>
                    </>
                }
            
        </div>
        </div>
    );
};

