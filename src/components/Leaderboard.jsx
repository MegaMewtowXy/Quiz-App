import React, { useEffect, useState } from 'react'
function readScores() { try { const raw = localStorage.getItem('qq_scores'); return raw ? JSON.parse(raw) : [] } catch (e) { return [] } }
export default function Leaderboard({ visible, onClose }) {
  const [scores, setScores] = useState([])
  useEffect(() => { if (visible) setScores(readScores()) }, [visible])
  if (!visible) return null
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Leaderboard</h3>
        {scores.length === 0 ? <p>No scores yet</p> : (
          <ol className="score-list">
            {scores.slice(0, 20).map((s, i) => (
              <li key={i}><div className="name">{s.name}</div><div className="meta">{s.score}/{s.total} • {new Date(s.date).toLocaleString()}</div></li>
            ))}
          </ol>
        )}
        <div className="modal-actions">
          <button className="btn-ghost" onClick={() => { localStorage.removeItem('qq_scores'); setScores([]) }}>Clear</button>
          <button className="btn-ghost" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  )
}