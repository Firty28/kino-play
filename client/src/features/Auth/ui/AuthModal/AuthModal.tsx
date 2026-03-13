import { useState } from "react";
import { LoginForm } from "../LoginForm/LoginForm";
import { RegisterForm } from "../RegisterForm/RegisterForm";


export const AuthModal = () => {
    const [formType, setFormType] = useState<'login' | 'register'>('register')

    

    return ( <>
            { formType == "register" ? (
                <RegisterForm swapFowmType={() => setFormType("login")}/>
            )
            :
            (
                <LoginForm swapFowmType={() => setFormType("register")}/>
            )
        }
        </>
    );
};
