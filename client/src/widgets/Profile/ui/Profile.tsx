import { useAuthStore } from "@/shared/store/useAuthStore";
import styles from "./profile.module.css"
import logoutLogo from "@/shared/assets/logout.svg"


interface UserInfoProps {
    name: string;
    avatarUrl?: string;
}

export const Profile = ({ name, avatarUrl }: UserInfoProps) => {

    const setIsAuth = useAuthStore( state => state.setIsAuth )

    function logoutHandler() {
        localStorage.setItem("token", " ")
        setIsAuth(false)
    }

    return (
        <div className={styles.wrapper}>
            {avatarUrl ? (
                <img className={styles.avatar} src={avatarUrl} alt={name} />
            ) : (
                <div className={styles.placeholder}>
                    {name.charAt(0).toUpperCase()}
                </div>
            )}

            <span className={styles.name}>{name}</span>
            <button onClick={logoutHandler} className={styles.logout}>
                <img src={logoutLogo} alt="Logout" className={styles.logo}/>
            </button>
        </div>
    );
};

export default Profile;