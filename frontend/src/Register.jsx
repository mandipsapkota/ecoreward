import { useState } from 'react'
import { registerUser, loginUser } from './api'

function Register({ onAuth, onSwitch }) {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)
    try {
      await registerUser({ username, email, password })
      const loginData = await loginUser({ username, password })
      onAuth(loginData.access)
    } catch (err) {
      setError(err.detail || 'Unable to register')
    }
  }

  return (
    <div className="card">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} required />
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Create account</button>
      </form>
      {error && <p className="error">{error}</p>}
      <p>
        Already registered? <button className="link-button" onClick={onSwitch}>Login</button>
      </p>
    </div>
  )
}

export default Register
