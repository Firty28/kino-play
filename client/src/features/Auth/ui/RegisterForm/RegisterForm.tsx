import { useState, type ChangeEvent } from "react";
import styles from "./registerForm.module.css"
import { registerUserApi } from "@/shared/api";
import { useAuthStore } from "@/shared/store/useAuthStore";
import { useModalStore } from "@/shared/store/useModalStore";
import { useShallow } from "zustand/shallow";
import { isValidEmail, getPasswordError } from "@/shared/lib";

interface IProps {
    swapFowmType: () => void
}

interface UserUnfo {
    name: string
    email: string
    password: string
}


export const RegisterForm = ({ swapFowmType }: IProps) => {

    const [password, setPassword] = useState("")
    

    const [userData, setUserData] = useState<UserUnfo>({
        name: '',
        email: '',
        password: '',
    })
    const [error, setError] = useState("")
    const { setIsAuth, setUserName, setUserEmail } = useAuthStore(
        useShallow(s => ({ setIsAuth: s.setIsAuth, setUserName: s.setUserName, setUserEmail: s.setUserEmail }))
    )
    const closeModal = useModalStore(state => state.closeModal)

    const handlerChange = (e: ChangeEvent<HTMLInputElement>, input: "name" | "password" | "email") => {
        setError("")
                setUserData({
                    ...userData,
                    [input]: e.target.value
                })
        }

    const sendData = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        setError("")

        if (userData.name === "" || userData.email === "" || userData.password === "") {
            setError("Заполните все поля")
            return
        }

        if (!isValidEmail(userData.email)) {
            setError("Введите корректный email")
            return
        }

        const passwordError = getPasswordError(userData.password)
        if (passwordError) {
            setError(passwordError)
            return
        }

        if (userData.password !== password) {
            setError("Пароли не совпадают")
            return
        }

        try {
            const result = await registerUserApi(userData)
            console.log(result);

            if (result?.status == 201) {
                if (result?.data.name) {
                    window.localStorage.setItem("token", result.data.token)
                    window.localStorage.setItem("refreshToken", result.data.refreshToken)
                    setUserName(result.data.name)
                    setUserEmail(result.data.email)
                    setIsAuth(true)
                    closeModal()
                }
            } else if (result?.status == 400) {
                setError("Такой пользователь уже существует")
            }


           
        } catch (error) {
            console.log(error);
            
        }
        
    }

    return (
        <div className={styles.wrapper}>
            <h2 className={styles.title}>Регистрация</h2>

            {error && <label style={{ color: "red", textAlign: "center", marginBottom: "5px", display: "block" }}>{error}</label>}
            <form className={styles.form}>
                <input 
                    value={userData?.name}
                    onChange={(e) => handlerChange(e, "name")}
                    className={styles.input}
                    placeholder="Имя пользователя"
                />

                <input
                    value={userData?.email}
                    onChange={(e) => handlerChange(e, "email")}
                    className={styles.input}
                    placeholder="Email"
                    type="email"
                />

                <input
                    value={userData?.password}
                    onChange={(e) => handlerChange(e, "password")}
                    className={styles.input}
                    placeholder="Пароль"
                    type="password"
                />

                <input
                    className={styles.input}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Повторите пароль"
                    type="password"
                />

                <button className={styles.submitButton} onClick={(e) => sendData(e)}>
                    Создать аккаунт
                </button>
            </form>

            <div className={styles.footer}>
                Уже есть аккаунт?
                <span className={styles.link} onClick={swapFowmType}> Войти</span>
            </div>
        </div>
    );
};

