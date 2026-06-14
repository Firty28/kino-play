import { useAuthStore } from "@/shared/store/useAuthStore";
import styles from "./headers.module.css"
import { AuthModal } from "@/features/Auth";
import { useModalStore } from "@/shared/store/useModalStore";
import { Modal } from "@/shared/ui";
import { Profile } from "@/widgets/Profile";




export function Header() {
    const openModal = useModalStore( state => state.openModal )
    const isAuth = useAuthStore( state => state.isAuth )
    const userName = useAuthStore( state => state.userName )

    function handleOpen() {
        openModal(<AuthModal/>)
        
    }

    return (
        <header className={styles.header}>

            <div className={styles.logo}>
                <img src="/favicon.svg" alt="KinoPlay" className={styles.logoIcon} />
                KinoPlay
            </div>
            {isAuth ? <Profile name={userName} avatarUrl={""} /> : <button className={styles.loginButton} onClick={handleOpen}> Войти </button>}
            <Modal></Modal>
        </header>
    );
}

