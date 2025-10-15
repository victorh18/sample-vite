import React from "react";
import { UserContext } from "./context";
import { useAppContext } from "../AppContext/context";

export const UserContextProvider = ({ children }: { children: React.ReactNode }) => {
    const { userInfo } = useAppContext()

    return (
        <UserContext.Provider value={{ userState: userInfo?.user, dispatch: userInfo.dispatch }}>
            {children}
        </UserContext.Provider>
    )

}