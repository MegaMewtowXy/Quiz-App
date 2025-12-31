import React from 'react'
const IMAGE = '/mnt/data/f4d584a5-7f15-451f-82f7-980d5d1b5410.png'
function decode(s) { const t = document.createElement('textarea'); t.innerHTML = s; return t.value }
export default function FinishScreen({ visible, playerName, scoreEntry, questions, onPlayAgain, onReview, onLeaderboard }) {
  if (!visible) return null
  return (
    <div className="modal-backdrop" onClick={() => { }}>
      <div className="modal finish-modal" onClick={e => e.stopPropagation()}>
        <div className="finish-hero" style={{ backgroundImage: `url(${IMAGE})` }}>
          <h2>Nice work, {playerName || 'Player'}!</h2>
          <p className="finish-sub">You scored <strong>{scoreEntry.score}</strong> / {scoreEntry.total}</p>
        </div>
        <div className="finish-body">
          <h4>Summary</h4>
          <p>Total: {scoreEntry.total} • Correct: {scoreEntry.score} • Wrong: {scoreEntry.total - scoreEntry.score}</p>
          <div className="answers-list">
            {questions && questions.map((q, idx) => {
              const chosen = q.shuffledOptions[q._selectedIndex]
              const correct = q.correct_answer
              const ok = chosen === correct
              return <div key={idx} className={'answer-row ' + (ok ? 'correct' : 'wrong')}><div className="qshort">{idx + 1}. {decode(q.question)}</div><div className="qmeta">Your: <strong>{decode(chosen || '—')}</strong> • Correct: <strong>{decode(correct)}</strong></div></div>
            })}
          </div>
          <div className="finish-actions">
            <button className="btn-primary" onClick={onPlayAgain}>Play Again</button>
            <button className="btn-ghost" onClick={onReview}>Review</button>
            <button className="btn-ghost" onClick={onLeaderboard}>Leaderboard</button>
          </div>
        </div>
      </div>
    </div>
  )
}