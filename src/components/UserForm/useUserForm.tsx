import { useActionState } from "react";
import { UserActionTypes } from "../../config/contexts/UserContext/actions";
import type { User } from "../../config/contexts/UserContext/types"
import { useAppContext } from "../../config/contexts/AppContext/context";

export const useUserForm = () => {
    const { userInfo } = useAppContext();
    const { dispatch } = userInfo;

    const handleForm = async (previousState: number, currentState: FormData) => {
        const currentUser = Object.fromEntries(currentState?.entries()) as User;

        // Simulating call to server
        await (new Promise((resolve) => setTimeout(() => resolve(0), 2_000)));

        dispatch({ type: UserActionTypes.UPDATE_USER, payload: currentUser });
        dispatch({ type: UserActionTypes.UPDATE_LOCATION, payload: currentUser });

        return previousState + 1;
    }

    const [state, formAction, isPending] = useActionState(handleForm, 0);

    return {
        state,
        formAction,
        isPending
    }
}