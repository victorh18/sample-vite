import { UserActionTypes, type UserActions } from "./actions";
import type { User } from "./types";

// Your typical reducer
export const userReducer = (state: User, action: UserActions) => {
    switch (action.type as UserActionTypes) {
        case UserActionTypes.UPDATE_USER:
            return { ...state, ...action.payload }
        case UserActionTypes.UPDATE_LOCATION:
            return { ...state, ...action.payload }
        default:
            return state;
    }
}

