import React from 'react'
function decodeHtml(s) { const t = document.createElement('textarea'); t.innerHTML = s; return t.value }
export default function QuestionCard({ item, selected, showAnswer, onSelect, timeLeft, timeMax }) {
  const opts = item.shuffledOptions
  return (
    <div className="qcard">
      <div className="q-header"><div className="q-category">{decodeHtml(item.category)}</div><div className="q-diff">{decodeHtml(item.difficulty)}</div></div>
      <h2 className="q-text">{decodeHtml(item.question)}</h2>
      <div className="timer-wrap"><div className="timer-bar" style={{ width: `${Math.max(0, (timeLeft / timeMax) * 100)}%` }} /></div>
      <div className="options">
        {opts.map((o, i) => {
          const isSel = selected === i
          const isCorrect = o === item.correct_answer
          let cls = 'opt'
          if (showAnswer) {
            if (isCorrect) cls = 'opt correct'
            else if (isSel) cls = 'opt wrong'
            else cls = 'opt disabled'
          } else if (isSel) cls = 'opt active'
          return <button key={i} className={cls} onClick={() => onSelect(i)}><span className="opt-index">{String.fromCharCode(65 + i)}</span><span className="opt-text">{decodeHtml(o)}</span></button>
        })}
      </div>
    </div>
  )
}