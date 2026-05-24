import { useState } from 'react'
import { loginUser } from './api'

function Login({ onAuth, onSwitch }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)
    try {
      const data = await loginUser({ username, password })
      onAuth(data.access)
    } catch (err) {
      setError(err.detail || 'Invalid credentials')
    }
  }

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} required />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
      {error && <p className="error">{error}</p>}
      <p>
        New? <button className="link-button" onClick={onSwitch}>Create an account</button>
      </p>
    </div>
  )
}

export default Login
