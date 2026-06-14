import styles from "./usersInRoom.module.css"
import { type User } from "@/pages/RoomPage";
import { formatTime } from "@/shared/lib";

interface IProps {
    users: User[]
}


export function UsersInRoom({ users }: IProps) {

    return (
        <div className={styles.usersList}>
            {users.map((user) => (
                <div className={styles.userItemWrapper} key={user.email}>
                    <div className={`${styles.userItem} ${user.isHost ? styles.host : ""}`}>
                        {user.name.charAt(0).toUpperCase()}
                    </div>

                    <div className={styles.timer}>{formatTime(user.time)}</div>
                </div>
            ))}
        </div>
    );
}
