import { useState } from 'react'
import styles from './loginForm.module.css'
import { getUserInfo, loginUserApi } from '@/shared/api'
import { useModalStore } from '@/shared/store/useModalStore'
import { useAuthStore } from '@/shared/store/useAuthStore'
import { useShallow } from 'zustand/shallow'
import { isValidEmail } from '@/shared/lib'
import { PasswordInput } from '@/shared/ui'

interface IProps {
    swapFowmType: () => void
}

interface UserUnfo {
    email: string
    password: string
}



export const LoginForm = ({ swapFowmType }: IProps) => {

    const { setIsAuth, setUserEmail, setUserName } = useAuthStore( 
        useShallow( s => ({ setIsAuth: s.setIsAuth, setUserName: s.setUserName, setUserEmail: s.setUserEmail }))
     )

    const [error, setError] = useState("")
    const closeModal = useModalStore(state => state.closeModal)

    const [userData, setUserData] = useState<UserUnfo>({
        email: '',
        password: ''
    })

     const handlerChange = (e: React.ChangeEvent<HTMLInputElement>, input: "name" | "password" | "email") => {
                    setUserData({
                        ...userData,
                        [input]: e.target.value
                    })
            }
    
        const sendData = async (e: React.MouseEvent<HTMLButtonElement>) => {
            e.preventDefault()
            setError("")

            if (userData.email === "" || userData.password === "") {
                setError("Заполните все поля")
                return
            }

            if (!isValidEmail(userData.email)) {
                setError("Введите корректный email")
                return
            }

            try {
                const result = await loginUserApi(userData.email, userData.password)
                console.log(result?.data.message);
                
                if (result?.data.message === "User not found") {
                    setError("Пользователь не найден")
                    return
                }


                if (!result) {
                    return    
                }
                
                window.localStorage.setItem("token", result.data.token)
                window.localStorage.setItem("refreshToken", result.data.refreshToken)
                setIsAuth(true)
                
                const userInfo = await getUserInfo(result.data.token)
                setUserName(userInfo.data.name)
                setUserEmail(userInfo.data.email)
                closeModal()
            } catch (error) {
                console.log(error);
                
            }
            
        }

    return (
        <div className={styles.wrapper}>
            <h2 className={styles.title}>Вход</h2>
            {error && <label style={{ color: "red", textAlign: "center", marginBottom: "5px", display: "block" }}>{error}</label>}
            <form className={styles.form}>
                <input
                    value={userData?.email}
                    onChange={(e) => handlerChange(e, "email")}
                    className={styles.input}
                    placeholder="Email"
                    type="email"
                />

                <PasswordInput
                    value={userData?.password}
                    onChange={(e) => handlerChange(e, "password")}
                    className={styles.input}
                    placeholder="Пароль"
                />
{/* 
                <div className={styles.options}>
                    <label className={styles.remember}>
                        <input type="checkbox" />
                        Запомнить меня
                    </label>

                    <span className={styles.forgot}>
                        Забыли пароль?
                    </span>
                </div> */}

                <button className={styles.submitButton} onClick={(e) => sendData(e)}>
                    Войти
                </button>
            </form>

            <div className={styles.footer}>
                Нет аккаунта?
                <span className={styles.link} onClick={swapFowmType}> Зарегистрироваться</span>
            </div>
        </div>
    )
}

