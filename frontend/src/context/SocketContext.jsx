import { createContext, useContext, useEffect, useState } from "react";
import io from "socket.io-client";
import {useAuthContext } from "./AuthContext";

const socketContext = createContext()
export const useSocketContext = () => {
    return useContext(socketContext)
}

export const SocketContextProvider = ({ children }) => {
    const [socket, setSocket] = useState(null)
    const { authUser } =useAuthContext()

    useEffect(() => {
        if (authUser) {
            const newSocket = io("http://localhost:3000", {
                query: { token: authUser.token },
            });

            setSocket(newSocket)
            return () => newSocket?.close()
        } else {
            if(socket){
                socket.close()
                setSocket(null)
            }
        }
    },[authUser])

    return (
        <socketContext.Provider value={socket}>
            {children}
        </socketContext.Provider>
    )

}