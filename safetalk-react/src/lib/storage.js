const STORAGE_KEY = "safetalk_history_v1"
const MAX_HISTORY = 50

export function saveToHistory(entry) {
  try {
    const history = getHistory()
    const newEntry = {
      ...entry,
      id: Date.now(),
      timestamp: Date.now(),
    }
    const updated = [newEntry, ...history].slice(0, MAX_HISTORY)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    
    // Dispatch custom event for history updates
    window.dispatchEvent(new CustomEvent('historyUpdated'))
  } catch (error) {
    console.error("Failed to save history:", error)
  }
}

export function getHistory() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return []
    return JSON.parse(data)
  } catch (error) {
    console.error("Failed to load history:", error)
    return []
  }
}

export function clearHistory() {
  try {
    localStorage.removeItem(STORAGE_KEY)
    window.dispatchEvent(new CustomEvent('historyUpdated'))
  } catch (error) {
    console.error("Failed to clear history:", error)
  }
}

export function getHistoryEntry(id) {
  const history = getHistory()
  return history.find(entry => entry.id === id) || null
}

