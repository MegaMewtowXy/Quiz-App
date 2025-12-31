import React, { useEffect, useState } from 'react'

export default function Settings({ categories, visible, onClose, options, setOptions }) {
  const [local, setLocal] = useState(options)
  useEffect(() => setLocal(options), [options])
  if (!visible) return null
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Settings</h3>
        <label>Category</label>
        <select value={local.category} onChange={e => setLocal({ ...local, category: e.target.value })}>
          <option value="any">Any</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <label>Difficulty</label>
        <select value={local.difficulty} onChange={e => setLocal({ ...local, difficulty: e.target.value })}>
          <option value="any">Any</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
        <label>Time per question (s)</label>
        <input type="number" min="5" max="60" value={local.time} onChange={e => setLocal({ ...local, time: Math.max(5, Number(e.target.value) || 5) })} />
        <div className="modal-actions">
          <button className="btn-ghost" onClick={() => { setLocal(options); onClose(); }}>Cancel</button>
          <button className="btn-primary" onClick={() => { setOptions(local); onClose(); }}>Save</button>
        </div>
      </div>
    </div>
  )
}