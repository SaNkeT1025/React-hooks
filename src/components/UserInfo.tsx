import React, { useContext } from 'react'
import { ThemeContext, UserContext } from '../App'

const UserInfo = () => {
  const user = useContext(UserContext)
  const theme = useContext(ThemeContext)

  return (
    <div>
      <div style={{ background: theme === "dark" ? "#333" : "#eee", color: theme === "dark" ? "#fff" : "#000", padding: "1rem", borderRadius: "8px" }}>
        <h3>User Info</h3>
        <p>Name: {user?.name}</p>
        <p>Role: {user?.role}</p>
        <p>Theme: {theme}</p>
      </div>
    </div>
  )
}

export default UserInfo
