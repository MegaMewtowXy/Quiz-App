import { useState, useCallback } from 'react'
const API_BASE = 'https://opentdb.com'

export default function useOpenTDB() {
  const [token, setToken] = useState(null)

  const getToken = useCallback(async () => {
    if (token) return token
    try {
      const res = await fetch(`${API_BASE}/api_token.php?command=request`)
      const j = await res.json()
      if (j.response_code === 0 && j.token) {
        setToken(j.token)
        return j.token
      }
    } catch (e) {
      console.warn('token request failed', e)
    }
    return null
  }, [token])

  const resetToken = useCallback(async (tkn) => {
    const t = tkn || token
    if (!t) return
    try {
      await fetch(`${API_BASE}/api_token.php?command=reset&token=${t}`)
      setToken(null)
    } catch (e) { console.warn('token reset failed', e) }
  }, [token])

  const fetchQuestions = useCallback(async ({ amount=5, category, difficulty, type='multiple' } = {}) => {
    const t = await getToken()
    const params = new URLSearchParams({ amount: String(amount), type })
    if (category && category !== 'any') params.append('category', String(category))
    if (difficulty && difficulty !== 'any') params.append('difficulty', difficulty)
    if (t) params.append('token', t)
    const url = `${API_BASE}/api.php?${params.toString()}`
    const res = await fetch(url)
    return res.json()
  }, [getToken, resetToken])

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api_category.php`)
      const j = await res.json()
      return j.trivia_categories || []
    } catch (e) { console.warn('fetchCategories failed', e); return [] }
  }, [])

  return { fetchQuestions, fetchCategories, resetToken }
}