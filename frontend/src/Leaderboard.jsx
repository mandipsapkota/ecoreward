function Leaderboard({ leaderboard, refresh }) {
  return (
    <div className="card">
      <div className="leaderboard-header">
        <h2>Leaderboard</h2>
        <button onClick={refresh}>Refresh</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Player</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {leaderboard.length === 0 ? (
            <tr>
              <td colSpan="3">No scores yet.</td>
            </tr>
          ) : (
            leaderboard.map((entry, index) => (
              <tr key={entry.id}>
                <td>{index + 1}</td>
                <td>{entry.user.username}</td>
                <td>{entry.points}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Leaderboard
