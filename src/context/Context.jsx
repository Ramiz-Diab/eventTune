import { createContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";
import { getCurrentUser } from "../auth/getCurrentUser";
import { setCurrentUser } from "../auth/Role";
import { Logout } from "../auth/Logout";


// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [AuthUser, SetAuthUser] = useState(getCurrentUser());

    // إذا انتهت جلسة Firebase، المستخدم المحفوظ بالمتصفح ما بيقدر يقرا بياناته
    useEffect(() => onAuthStateChanged(auth, (user) => {
        if (!user) {
            setCurrentUser(null)
            SetAuthUser(null)
        }
    }), [])

    const login = (userObj) => {
        setCurrentUser(userObj)
        SetAuthUser(userObj)
    }
    const logout = () => {
        Logout();
        SetAuthUser(null)
    }
    return (
        <AuthContext.Provider
            value={{ AuthUser, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    )
}