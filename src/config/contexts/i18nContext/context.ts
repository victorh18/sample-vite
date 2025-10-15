import { createContext } from "react";
import type { Language } from "./types";

let language: Language = "EN-us";
const setLanguage = (newLanguage: Language) => {
    language = newLanguage;
}

export const I18nContext = createContext<{ language: Language, setLanguage: (newLanguage: Language) => void }>({ language, setLanguage });

