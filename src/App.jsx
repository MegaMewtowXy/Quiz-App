import React, { useEffect, useRef, useState } from 'react'
import useOpenTDB from './hooks/useOpenTDB'
import Header from './components/Header.jsx'
import StartPrompt from './components/StartPrompt.jsx'
import Settings from './components/Settings.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import QuestionCard from './components/QuestionCard.jsx'
import FinishScreen from './components/FinishScreen.jsx'
import { explode } from './utils/confetti.js'
function shuffle(a) {
  const c = [...a];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]]
  }
  return c
}
function readScores() {
  try {
    const r = localStorage.getItem('qq_scores');
    return r ? JSON.parse(r) : []
  }
  catch (e) {
    return []
  }
}
function saveScore(e) {
  try {
    const cur = readScores();
    cur.push(e);
    cur.sort((a, b) => (b.score / b.total) - (a.score / a.total));
    localStorage.setItem('qq_scores', JSON.stringify(cur.slice(0, 50)))
  }
  catch (err) {
  }
}
export default function App() {
  const { fetchQuestions, fetchCategories } = useOpenTDB()
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('qq_theme') || 'dark'
    }
    catch (e) {
      return 'dark'
    }
  })
  const [showStart, setShowStart] = useState(true)
  const [playerName, setPlayerName] = useState(null)
  const [questions, setQuestions] = useState([])
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [score, setScore] = useState(0)
  const [options, setOptions] = useState({ category: 'any', difficulty: 'any', time: 18 })
  const [categories, setCategories] = useState([])
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [leaderOpen, setLeaderOpen] = useState(false)
  const [showFinish, setShowFinish] = useState(false)
  const timerRef = useRef(null)
  const timeLeftRef = useRef(0)
  const canvasRef = useRef(null)
  const NUM = 10
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    fetchCategories().then(list => { if (list && list.length) setCategories(list) }).catch(() => { })
  }, [])

  // toggle body.modal-open whenever any modal is visible
  useEffect(() => {
    const any = showStart || settingsOpen || leaderOpen || showFinish
    try { if (any) document.body.classList.add('modal-open'); else document.body.classList.remove('modal-open') } catch (e) { }
    return () => { try { document.body.classList.remove('modal-open') } catch (e) { } }
  }, [showStart, settingsOpen, leaderOpen, showFinish])

  useEffect(() => { if (!showStart) loadQuiz() }, [showStart])

  async function loadQuiz() {
    setShowFinish(false)
    setQuestions([]); setIndex(0); setSelected(null); setShowAnswer(false); setScore(0)
    try {
      const res = await fetchQuestions({ amount: NUM, category: options.category, difficulty: options.difficulty, type: 'multiple' })
      if (!res || res.response_code !== 0 || !res.results) { console.warn('fetch failed', res); return }
      const prepared = res.results.map(r => ({ ...r, shuffledOptions: shuffle([r.correct_answer, ...r.incorrect_answers]) }))
      setQuestions(prepared)
      setIndex(0); setSelected(null); setShowAnswer(false); setScore(0)
      startTimer()
    } catch (e) { console.error(e) }
  }

  useEffect(() => { return () => stopTimer() }, [])

  function startTimer() {
    stopTimer()
    timeLeftRef.current = options.time
    setTimerLeft(options.time)
    timerRef.current = setInterval(() => {
      if (leaderOpen || showStart || showFinish) return
      timeLeftRef.current -= 1
      setTimerLeft(timeLeftRef.current)
      if (timeLeftRef.current <= 0) {
        stopTimer()
        setShowAnswer(true)
        setTimeout(() => {
          if (index + 1 < questions.length) { setIndex(i => i + 1); setSelected(null); setShowAnswer(false); startTimer() }
          else finishQuiz()
        }, 900)
      }
    }, 1000)
  }

  function stopTimer() { if (timerRef.current) clearInterval(timerRef.current); timerRef.current = null }

  const [timerLeft, setTimerLeft] = useState(options.time)

  function handleSelect(i) {
    if (showAnswer || leaderOpen || showStart || showFinish) return
    setSelected(i)
    setQuestions(prev => { const cp = [...prev]; cp[index] = { ...cp[index], _selectedIndex: i }; return cp })
    setShowAnswer(true)
    const chosen = questions[index].shuffledOptions[i]
    if (chosen === questions[index].correct_answer) setScore(s => s + 1)
    stopTimer()
    setTimeout(() => {
      if (index + 1 < questions.length) { setIndex(i => i + 1); setSelected(null); setShowAnswer(false); startTimer() }
      else finishQuiz()
    }, 900)
  }

  function finishQuiz() {
    stopTimer()
    setShowAnswer(true)
    try { explode(canvasRef.current, 120) } catch (e) { }
    const entry = { name: playerName || 'Anonymous', score, total: questions.length, date: new Date().toISOString() }
    saveScore(entry)
    setTimeout(() => { setShowFinish(true) }, 700)
  }

  function handleStart(name) { setPlayerName(name || 'Anonymous'); setShowStart(false) }
  function handlePlayAgain() { setShowFinish(false); setLeaderOpen(false); loadQuiz() }
  function handleReview() { setShowFinish(false); /* could implement full review mode */ setLeaderOpen(true) }
  function handleOpenLeaderboard() { setShowFinish(false); setLeaderOpen(true) }

  return (
    <div className="app-root">
      <canvas ref={canvasRef} className="confetti-canvas" />
      <div className="center-wrap">
        <div className="card-shell">
          {showStart ? (
            <StartPrompt visible={showStart} onStart={handleStart} />
          ) : (
            <>
              <Header theme={theme} setTheme={setTheme} openSettings={() => { if (!showStart && !showFinish) setSettingsOpen(true) }} openLeaderboard={() => { if (!showStart && !showFinish) setLeaderOpen(true) }} disableActions={showFinish || showStart} />

              <div className="card">
                <div className="top">
                  <div className="title-row"><h1>Smart Quiz</h1><div className="meta">Question {Math.min(index + 1, questions.length)} / {NUM}</div></div>
                  <div className="progress-wrap"><div className="progress" style={{ width: `${Math.round(((index) / NUM) * 100)}%` }} /></div>
                </div>

                {questions && questions.length > 0 ? (
                  <>
                    <QuestionCard item={questions[index]} selected={selected} showAnswer={showAnswer} onSelect={handleSelect} timeLeft={timerLeft} timeMax={options.time} />
                    <div className="footer">
                      <div className="score">Player: <strong>{playerName || '—'}</strong> • Score: <strong>{score}</strong></div>
                      <div className="controls"><button className="btn-primary" onClick={loadQuiz}>New Quiz</button><button className="btn-ghost" onClick={() => { setIndex(0); setSelected(null); setShowAnswer(false); setScore(0); startTimer() }}>Restart</button></div>
                    </div>
                  </>
                ) : (
                  <div className="empty"><p>No questions loaded yet.</p><div className="controls"><button className="btn-primary" onClick={loadQuiz}>Load</button></div></div>
                )}
              </div>
            </>
          )}
          <div className="credits">Questions by <a href="https://opentdb.com" target="_blank">Open Trivia DB</a></div>
        </div>
      </div>
      <Settings visible={settingsOpen} onClose={() => setSettingsOpen(false)} categories={categories} options={options} setOptions={setOptions} />
      <Leaderboard visible={leaderOpen} onClose={() => setLeaderOpen(false)} />
      <FinishScreen visible={showFinish} playerName={playerName} scoreEntry={{ score, total: questions.length }} questions={questions} onPlayAgain={handlePlayAgain} onReview={handleReview} onLeaderboard={handleOpenLeaderboard} />
    </div>
  )
}