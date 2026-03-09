import React, { useState } from 'react'
import './Login.css'

const Login = ({ setIsLoggedIn }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    if (email === 'hiibye' && password === 'byehii') {
      setIsLoggedIn(true)
    } else {
      alert('Invalid credentials')
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login to ZenTask</h2>
        <input type="text" placeholder="Username" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  )
}

export default Login
