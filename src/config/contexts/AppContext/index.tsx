import { useReducer, useState } from "react";
import type { Language } from "../i18nContext/types";
import type { User } from "../UserContext/types"
import { AppContext } from "./context"
import { userReducer } from "../UserContext/reducer";

export const AppContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [language, setLanguage] = useState<Language>("ES-es");
    const [userState, dispatch] = useReducer(userReducer, {} as User);

    return (
        <AppContext value={{ languageInfo: { language, setLanguage }, userInfo: { user: userState, dispatch } }}>
            {children}
        </AppContext>
    )
}