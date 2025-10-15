// Once we have our top level state type
export type User = {
    firstName: string;
    lastName: string;
    birthDate: string;
    location: string;
}

// We can more safely identify, directly from the type, which values will be updated for which
export type UserUpdateArgs = Pick<User, "firstName" | "lastName">

export type UserLocationUpdateArgs = Pick<User, "location">
