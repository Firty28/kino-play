import React, { useState } from "react";
import styles from "./selectKino.module.css"
import { createRoomApi } from "@/shared/api/Room/createRoom";
import { useNavigate } from "react-router-dom";
import { useRoomStore } from "@/shared/store/useRoomStore";
import { getRutubeId, isRutubeUrl } from "@/shared/lib";
import rutubeLogo from "@/shared/assets/Icon_RUTUBE_dark_color.svg"


interface IFilmData {
    filmUrl: string
}

export const SelectKino = () => {


    const RoomStore = useRoomStore( state => state )
    const [filmData, setFilmData] = useState<IFilmData>({
        filmUrl: ""
    })
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    async function createRoom(e: React.MouseEvent<HTMLElement>) {
        e.preventDefault()
        setError("")

        if (isLoading) return

        if (!filmData.filmUrl.trim()) {
            setError("Введите ссылку на видео")
            return
        }

        if (!isRutubeUrl(filmData.filmUrl)) {
            setError("Ссылка должна быть на видео с RUTUBE")
            return
        }

        const filmName = getRutubeId(filmData.filmUrl)
        if (!filmName) {
            setError("Не удалось распознать ссылку на видео")
            return
        }

        setIsLoading(true)
        try {
            const responseRoomApi = await createRoomApi({
                name: filmName,
                filmUrl: filmData.filmUrl,
                inviteCode: String(Math.trunc(Math.random() * 1_000_000)),
                isPrivate: false
            })
            if (responseRoomApi?.status === 201) {
                setFilmData({ filmUrl: "" })
                RoomStore.setIdRoom(responseRoomApi.data.id)
                RoomStore.setInviteCode(responseRoomApi.data.invite_code)
                RoomStore.setFilmUrl(responseRoomApi.data.film_url)
                RoomStore.setName(responseRoomApi.data.name)
                navigate(`/room/${responseRoomApi.data.invite_code}`, { state: { role: "host" } })
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className={styles.wrapper}>
            
            <div className={styles.container}>
                <h2>Создать комнату</h2>

                {error && <label style={{ color: "red", textAlign: "center", marginBottom: "10px", display: "block" }}>{error}</label>}

                <form className={styles.form}>
                    <div className={styles.text}>
                        <ol className={styles.list}>
                            <li >
                                1. Найдите видео на
                                <span className={styles.rutube}>
                                    <img src={rutubeLogo} alt="" className={styles.rutubeLogo} />
                                    <a href="https://rutube.ru/" target="_blank">RUTUBE</a>
                                </span>
                            </li>
                            <li>2. Нажмите <b>"Поделиться"</b> и скопируйте ссылку</li>
                            <li>3. Вставьте ссылку в поле ниже</li>
                        </ol>
                    </div>
                    <label className={styles.label}>URL</label>
                    <input className={styles.input} type="text" placeholder="Введите URL" onChange={(e) => setFilmData({ ...filmData, filmUrl: e.target.value })} value={filmData.filmUrl}/>

                    <button className={styles.button} type="submit" onClick={(e) => createRoom(e)} disabled={isLoading}>
                        {isLoading ? <span className={styles.spinner} /> : "Создать"}
                    </button>
                </form>
            </div>
        </div>
    );
};
