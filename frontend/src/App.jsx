import { useEffect, useState } from 'react'
import { getProfile, getLeaderboard } from './api'
import Game from './Game'
import Leaderboard from './Leaderboard'
import Login from './Login'
import Register from './Register'

const STORAGE_KEY = 'eco_reward_token'

function App() {
  const [token, setToken] = useState(localStorage.getItem(STORAGE_KEY))
  const [user, setUser] = useState(null)
  const [mode, setMode] = useState('game')
  const [leaderboard, setLeaderboard] = useState([])

  useEffect(() => {
    if (token) {
      getProfile(token).then(profile => {
        if (profile?.id) setUser(profile)
      })
    }
    fetchLeaderboard()
  }, [token])

  const onLogin = (newToken) => {
    localStorage.setItem(STORAGE_KEY, newToken)
    setToken(newToken)
  }

  const onLogout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setToken(null)
    setUser(null)
  }

  const fetchLeaderboard = async () => {
    const data = await getLeaderboard()
    setLeaderboard(data || [])
  }

  return (
    <div className="app-shell">
      <header>
        <div>
          <h1>EcoReward</h1>
          <p>React + Django prototype with YOLO-based game flow.</p>
        </div>
        <nav>
          <button onClick={() => setMode('game')}>Game</button>
          <button onClick={() => setMode('leaderboard')}>Leaderboard</button>
          {token ? (
            <button onClick={onLogout}>Logout</button>
          ) : (
            <button onClick={() => setMode('login')}>Login / Register</button>
          )}
        </nav>
      </header>
      <main>
        {token ? (
          <> 
            <div className="profile-banner">
              Logged in as <strong>{user?.username || 'Player'}</strong>
            </div>
            {mode === 'game' && <Game token={token} onScoreSubmitted={fetchLeaderboard} />}
            {mode === 'leaderboard' && <Leaderboard leaderboard={leaderboard} refresh={fetchLeaderboard} />}
          </>
        ) : (
          <div className="auth-area">
            {mode === 'register' && <Register onAuth={onLogin} onSwitch={() => setMode('login')} />}
            {(mode === 'login' || mode === 'game') && <Login onAuth={onLogin} onSwitch={() => setMode('register')} />}
          </div>
        )}
      </main>
      <footer>
        <span>Backend on Django / SQLite · YOLO detection endpoint included.</span>
      </footer>
    </div>
  )
}

export default App
