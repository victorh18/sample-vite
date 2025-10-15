import { useUserForm } from "./useUserForm"

export const UserForm = () => {
    const { formAction, state, isPending } = useUserForm();

    return (
        <form style={{ display: 'flex', flexDirection: 'column' }}>
            <label htmlFor="firstName" style={{ alignSelf: 'flex-start' }}>First Name:</label>
            <input name="firstName" type="text" />
            <br />
            <label htmlFor="lastName" style={{ alignSelf: 'flex-start' }}>Last Name:</label>
            <input name="lastName" type="text" />
            <br />
            <label htmlFor="location" style={{ alignSelf: 'flex-start' }}>Location:</label>
            <input name="location" type="text" />
            <button formAction={formAction} disabled={isPending}>Send</button>
            <p>You have sent {state} users so far!</p>
        </form>
    )
}