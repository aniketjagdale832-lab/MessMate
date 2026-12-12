import React, { createContext, useState } from 'react'

export const AuthContext = createContext();
const AuthContextProvider = ({children}) => {
     const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("loggedIn");
        return savedUser ? JSON.parse(savedUser) : null;
    });
  return (
    <>
        <AuthContext.Provider value={{user, setUser}}>
            {children}
        </AuthContext.Provider>
    </>
  )
}

export default AuthContextProvider