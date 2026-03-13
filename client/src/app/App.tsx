import './App.css'
import { Routes, Route } from 'react-router-dom'
import { HomePage } from '@/pages/HomePage'
import { RoomPage } from '@/pages/RoomPage'
import { Redirect } from '@/widgets/Redirect'
import { useEffect } from 'react'
import { getUserInfo } from '@/shared/api'
import { useAuthStore } from '@/shared/store/useAuthStore'
import { useShallow } from 'zustand/shallow'

export function App() {

  const { setIsAuth, setUserName, setUserEmail } = useAuthStore( 
    useShallow(s => ({ setIsAuth: s.setIsAuth, setUserName: s.setUserName, setUserEmail: s.setUserEmail }))
   )

  useEffect(() => {
    (async function() {
      try {
        const token = localStorage.getItem("token")
        if (token) {
          const result = await getUserInfo(token)
          if (result.status === 201) {
            setIsAuth(true)
            setUserName(result.data.name)
            setUserEmail(result.data.email)
          } else { 
            setIsAuth(false)
          }
        } else {
          setIsAuth(false)
          console.log("Нет токена");
        }
      } catch (error) {
        setIsAuth(false)
        console.log(`Get token error ${error}`)
      }
    })()
  }, [setIsAuth, setUserName])

  return (
    <div className="app">
      <Routes>
        <Route path='/' element={<HomePage />}/>
        <Route path='/room/:id' element={<RoomPage />}/>

        <Route path='/room/invite/:id' element={<Redirect/>}/>
      </Routes>
    </div>
  )
}
