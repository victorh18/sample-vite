import type { Language } from "../i18nContext/types";
import type { UserActions } from "../UserContext/actions";
import type { User } from "../UserContext/types";

export interface AppData {
    languageInfo: {
        language: Language,
        setLanguage: (newLanguage: Language) => void
    },
    userInfo: {
        user: User,
        dispatch: React.Dispatch<UserActions>
    }
}