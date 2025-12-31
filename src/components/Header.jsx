import React from 'react'

export default function Header({ theme, setTheme, openSettings, openLeaderboard, disableActions }) {
  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('qq_theme', next) } catch (e) { }
  }

  return (
    <div className="header">
      <div className="brand">
        <div className="logo">🧠</div>
        <div>
          <div className="title">Smart Quiz</div>
          <div className="subtitle">fast • focused • fun</div>
        </div>
      </div>

      <div className="actions">
        <button className="btn-ghost" onClick={openLeaderboard} disabled={disableActions}>Leaderboard</button>
        <button className="btn-ghost" onClick={openSettings} disabled={disableActions}>Settings</button>
        <button className="btn-ghost" onClick={toggle}>Theme</button>
      </div>
    </div>
  )
}