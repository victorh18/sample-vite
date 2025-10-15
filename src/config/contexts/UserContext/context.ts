import { createContext, useContext } from "react";
import type { User } from "./types";
import type { UserActions } from "./actions";

export const UserContext =
    createContext<{ userState: User, dispatch: React.Dispatch<UserActions> }> // We type the context so when we will provide the values, we make sure it takes both the state and the dispatcher
        ({ userState: {} as User, dispatch: () => undefined });               // And then provide default values

export const useUserContext = () => useContext(UserContext);