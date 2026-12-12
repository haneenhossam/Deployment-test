import { createContext, useContext, useEffect, useState } from 'react'

const KEY = 'aurelle-moodboard'
const MoodboardContext = createContext(null)

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

export function MoodboardProvider({ children }) {
  const [saved, setSaved] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(saved))
    } catch {
      // storage unavailable: keep in memory only
    }
  }, [saved])

  const toggle = (id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const has = (id) => saved.includes(id)

  return <MoodboardContext.Provider value={{ saved, toggle, has }}>{children}</MoodboardContext.Provider>
}

export const useMoodboard = () => useContext(MoodboardContext)

export function SaveButton({ id, large = false }) {
  const { has, toggle } = useMoodboard()
  const on = has(id)
  return (
    <button
      type="button"
      className={`save-btn ${on ? 'is-on' : ''} ${large ? 'is-large' : ''}`}
      aria-pressed={on}
      aria-label={on ? 'Remove from moodboard' : 'Save to moodboard'}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle(id)
      }}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"
          fill={on ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      {large && <span>{on ? 'Saved to moodboard' : 'Save to moodboard'}</span>}
    </button>
  )
}
