import { createContext, useContext } from "react";
import type { AppData } from "./types";

export const AppContext = createContext<AppData>({} as AppData);

export const useAppContext = () => useContext(AppContext);
