import { I18nContext } from "./context"
import { useAppContext } from "../AppContext/context"

export const I18nContextProvider = ({ children }: { children: React.ReactNode }) => {
    const { languageInfo } = useAppContext()

    return (
        <I18nContext value={{ language: languageInfo.language, setLanguage: languageInfo.setLanguage }}>
            {children}
        </I18nContext>
    )
}
