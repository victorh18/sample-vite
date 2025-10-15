import type { UserLocationUpdateArgs, UserUpdateArgs } from "./types";

// We create an enum to more easely associate the possible payloads that each action takes
export enum UserActionTypes {
    UPDATE_USER = "UPDATE_USER",
    UPDATE_LOCATION = "UPDATE_LOCATION"
}

// We declare the relationship between these actions and the types their payloads accept
export interface UpdateUser {
    type: UserActionTypes.UPDATE_USER,
    payload: UserUpdateArgs
}

export interface UpdateUserLocation {
    type: UserActionTypes.UPDATE_LOCATION,
    payload: UserLocationUpdateArgs
}

// And we bundle them together as possible combinations that our reducer can accept
export type UserActions = |
    UpdateUser |
    UpdateUserLocation