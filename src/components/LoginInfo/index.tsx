import { memo, useContext } from "react";
import { UserActionTypes } from "../../config/contexts/UserContext/actions";
import { useUserContext } from "../../config/contexts/UserContext/context";
import { I18nContext } from "../../config/contexts/i18nContext/context";
import { useAppContext } from "../../config/contexts/AppContext/context";

export const LoginInfo = memo(({ onCreateUser }: { onCreateUser: () => void }) => {
    //const { userState, dispatch } = useUserContext();
    const { userInfo } = useAppContext();
    const { user: userState, dispatch } = userInfo;
    const { language, setLanguage } = useContext(I18nContext);

    console.log('LoginInfo rerendered!');

    const updateUser = () => {
        onCreateUser();
        dispatch({
            type: UserActionTypes.UPDATE_USER,
            payload: {
                firstName: "Victor",
                lastName: "de la Rosa"
            }
        })
    }

    return (
        <>
            <p>{userState.firstName}</p>
            <p>{userState.lastName}</p>
            <i style={{ display: 'block' }}>{userState.location}</i>
            <button onClick={updateUser}>Update user</button>
            <button onClick={() => setLanguage(language == "EN-us" ? 'ES-es' : 'EN-us')}>Change language</button>
        </>
    )
})