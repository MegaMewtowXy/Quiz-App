import React from 'react'

export default function Question({ q, selected, showAnswer, onSelect }) {
  return (
    <div>
      <div className="question">{q.question}</div>
      <div className="options">
        {q.options.map((opt, i) => {
          const isSelected = selected === i;
          const isCorrect = q.correct === i;
          let cls = 'option';
          if (showAnswer) {
            if (isCorrect) cls = 'option correct';
            else if (isSelected) cls = 'option wrong';
            else cls = 'option disabled';
          } else if (isSelected) cls = 'option active';

          return (
            <button key={i} className={cls} onClick={() => onSelect(i)}>
              <span className="opt-index">{String.fromCharCode(65 + i)}</span>
              <span className="opt-text">{opt}</span>
            </button>
          );
        })}
      </div>
    </div>
  )
}