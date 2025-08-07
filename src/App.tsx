
import { createContext, use, useMemo, useState } from 'react'
import './App.css'
import Dashboard from './components/Dashboard';
import UseReducerDemo from './components/UseReducerDemo';
import UseCallback from './components/UseCallback';
import UseRef from './components/UseRef';
import UseRefDom from './components/UseRefDom';

interface User {
  name: string;
  role: string;
}

export const UserContext = createContext<User | null>(null);
export const ThemeContext = createContext('light');

function App() {

  const [ user, setUser] = useState<User>({ name: "Sanket", role: "admin" });
  const [theme, setTheme] = useState('light')

  const onToggleTheme = () =>{
    setTheme((prev) => (prev == 'light' ? 'dark' : 'light'));
  }

  const onSwitchUser = () => {
    setUser((prev: User) =>
    prev.name === "Sanket"
    ? { name: "Pratik", role: "user" }
    : { name: "Sanket", role: "admin" }
    );
  }

  const userValue = useMemo(()=> user,[user]);
  const themeValue = useMemo(()=> theme,[theme])


  return (
    <>
        <UserContext.Provider value ={userValue}>
          <ThemeContext.Provider value={themeValue}>
            <Dashboard 
              onToggleTheme={onToggleTheme}
              onSwitchUser={onSwitchUser}
            />
            <UseReducerDemo/>
            <UseCallback/>
            <UseRefDom/>
            <UseRef/>
          </ThemeContext.Provider>
        </UserContext.Provider>
    </>
  )
}

export default App
