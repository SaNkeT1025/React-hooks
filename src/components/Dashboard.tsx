import React from 'react'
import UserInfo from './UserInfo'
import ThemeSetting from './ThemeSetting'

const Dashboard = ({ onToggleTheme, onSwitchUser }: { onToggleTheme: () => void; onSwitchUser: () => void }) => {
  return (
    <div>
      <h2>Dashboard</h2>
      <button onClick={onToggleTheme} style={{ marginRight: "10px" }}>
        Toggle Theme
      </button>
      <button onClick={onSwitchUser}>Switch User</button>
      <UserInfo/>
      <ThemeSetting/>
    </div>
  )
}

export default Dashboard
