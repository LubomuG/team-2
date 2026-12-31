import { useEffect, useState } from 'react'

const KEY = 'advent-seen'

// читаємо з localStorage масив номерів відкритих віконець
function loadSeen() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

// які віконця вже відкривали
export function useProgress() {
  const [seen] = useState(loadSeen)
  return { count: seen.length, isSeen: (id) => seen.includes(id) }
}

// позначає віконце відкритим; якщо id — null, нічого не робить
export function useMarkSeen(id) {
  useEffect(() => {
    if (id === null) return
    const seen = loadSeen()
    if (seen.includes(id)) return
    try {
      localStorage.setItem(KEY, JSON.stringify([...seen, id]))
    } catch {
      // сховище недоступне — календар працює далі, просто без збереження
    }
  }, [id])
}
