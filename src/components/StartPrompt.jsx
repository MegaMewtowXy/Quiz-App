import React, { useState } from 'react'

export default function StartPrompt({ visible, onStart }) {
  const [name, setName] = useState('')
  if (!visible) return null
  return (
    <div className="modal-backdrop" onClick={() => { }}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Ready to play?</h3>
        <p>Enter your name to record your score (optional)</p>
        <label>Your name</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Name (optional)" />
        <div className="modal-actions">
          <button className="btn-ghost" onClick={() => onStart('Anonymous')}>Play as Guest</button>
          <button className="btn-primary" onClick={() => onStart((name || 'Anonymous').trim())}>Start</button>
        </div>
      </div>
    </div>
  )
}