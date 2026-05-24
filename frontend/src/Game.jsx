import { useState } from 'react'
import { detectImage, submitScore } from './api'

function Game({ token, onScoreSubmitted }) {
  const [image, setImage] = useState(null)
  const [detections, setDetections] = useState([])
  const [status, setStatus] = useState(null)
  const [points, setPoints] = useState(0)
  const [error, setError] = useState(null)

  const handleDetect = async () => {
    if (!image) {
      setError('Please choose an image to analyze.')
      return
    }
    setError(null)
    setStatus('Analyzing...')
    try {
      const response = await detectImage(image, token)
      setDetections(response.detections || [])
      const scoreValue = Math.max(1, response.detections?.length || 0) * 10
      setPoints(scoreValue)
      setStatus(`Detected ${response.detections?.length || 0} objects. Score ${scoreValue}`)
    } catch (err) {
      setError(err.detail || 'Detection failed')
      setStatus(null)
    }
  }

  const handleSubmitScore = async () => {
    setError(null)
    try {
      await submitScore(points, token)
      setStatus('Score submitted!')
      setDetections([])
      setImage(null)
      setPoints(0)
      onScoreSubmitted()
    } catch (err) {
      setError(err.detail || 'Unable to submit score')
    }
  }

  return (
    <div className="card">
      <h2>YOLO Waste Game</h2>
      <p>Upload an image and use YOLO to detect objects. You earn points based on detection results.</p>
      <div className="field-row">
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
        <button onClick={handleDetect}>Analyze with YOLO</button>
      </div>
      {status && <p className="status">{status}</p>}
      {error && <p className="error">{error}</p>}
      {detections.length > 0 && (
        <div className="detections">
          <h3>Detections</h3>
          <ul>
            {detections.map((item, index) => (
              <li key={index}>
                {item.label} ({item.confidence.toFixed(2)})
              </li>
            ))}
          </ul>
          <button onClick={handleSubmitScore}>Submit Score ({points})</button>
        </div>
      )}
    </div>
  )
}

export default Game
