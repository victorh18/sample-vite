import { useCallback, useContext, useEffect, useState } from 'react'
import './App.css'
import { ENV } from './config/constants/environment'
import { UserContextProvider } from './config/contexts/UserContext'
import { LoginInfo } from './components/LoginInfo'
import { I18nContext } from './config/contexts/i18nContext/context'
import { UserForm } from './components'

function App() {
  const { language } = useContext(I18nContext);
  const [usersCreated, setUsersCreated] = useState(0);
  const [changingValue, setChangingValue] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setChangingValue((previousValue) => previousValue + 1);
    }, 1_000)
  }, []);

  const getLinkText = language == 'EN-us' ? "Click on the Vite and React logos to learn more" : "Cliquea en los íconos de React y Vite para aprender más"
  console.log("App component re-rendered!");

  const trackUserUpdates = useCallback(() => {
    setUsersCreated(usersCreated + 1);
    console.log(`Now there are ${usersCreated}`);
  }, [])

  return (
    <>
      <h1>Vite + React</h1>
      <h4>(Running in {ENV.ENV})</h4>
      <h6>{`${changingValue} seconds have passed!`}</h6>
      {/* <UserContextProvider> */}
      <LoginInfo onCreateUser={trackUserUpdates} />
      {/* </UserContextProvider> */}
      <p className="read-the-docs">
        {getLinkText}
      </p>
      <UserForm />
    </>
  )
}

export default App
