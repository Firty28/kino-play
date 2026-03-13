import { useAuthStore } from "@/shared/store/useAuthStore";
import styles from "./main.module.css";
import image from "@/shared/assets/image/inoplay-image.avif"
import { useModalStore } from "@/shared/store/useModalStore";
import { AuthModal } from "@/features/Auth";
import { SelectKino } from "@/widgets/SelectKino";

export function Main() {
    const isAuth = useAuthStore( state => state.isAuth )
    const openModal = useModalStore( state => state.openModal )

    function createRoom() {
        if (!isAuth) {
            openModal(<AuthModal/>)
        } else {
            openModal(<SelectKino/>)
        }
    }

    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.descriptionHome}>
                    <div className={styles.text}>
                        <h1 className={styles.title}>
                            Смотрите фильмы вместе, даже на расстоянии
                        </h1>

                        <p className={styles.description}>
                            KinoPlay — это место, где фильмы становятся общим опытом. Создавайте комнаты, приглашайте друзей и смотрите любимые фильмы вместе, где бы вы ни находились. Видео синхронизируется для всех участников, а встроенный чат позволяет обсуждать самые интересные моменты прямо во время просмотра.
                        </p>
                    </div>
                    <div className={styles.imageWrapper}>
                        <img
                            src={image}
                            alt="Watch together"
                            className={styles.image}
                        />
                    </div>
                </div>
                <div className={styles.buttonGroup}>
                    <button className={`${styles.btn} ${styles.btnConnect}`} onClick={createRoom}>Создать комнату</button>
                    {/* <button className={`${styles.btn} `}>Подключиться к комнате</button> */}
                </div>
            </div>
        </section>
    );
}