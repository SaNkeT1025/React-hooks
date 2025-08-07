import React, { useContext } from 'react'
import { ThemeContext } from '../App'

const ThemeSetting = () => {

  const theme = useContext(ThemeContext)

  return (
    <div>
        <div style={{ marginTop: "1rem" }}>
            <h3>Theme Settings</h3>
            <p>Current Theme: {theme}</p>
        </div>
    </div>
  )
}

export default ThemeSetting
