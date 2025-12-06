import { useState, useEffect } from "react"
import { getHistory, clearHistory } from "@/lib/storage"
import { Trash2 } from "lucide-react"
import { formatPercent } from "@/lib/utils"
import { cn } from "@/lib/utils"

const History = ({ onSelectEntry }) => {
  const [history, setHistory] = useState([])

  useEffect(() => {
    loadHistory()
    
    const handleHistoryUpdate = () => {
      loadHistory()
    }
    
    window.addEventListener('historyUpdated', handleHistoryUpdate)
    return () => window.removeEventListener('historyUpdated', handleHistoryUpdate)
  }, [])

  const loadHistory = () => {
    const data = getHistory()
    setHistory(data)
  }

  const handleClearHistory = () => {
    if (confirm("Are you sure you want to clear all history?")) {
      clearHistory()
      loadHistory()
    }
  }

  if (history.length === 0) {
    return null
  }

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs sm:text-sm text-gray-600 font-bold uppercase tracking-wider">
          RECENT SUBMISSIONS
        </div>
        {history.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="text-xs text-fraud hover:text-fraud/80 font-bold hover:underline transition-all flex items-center gap-1"
          >
            <Trash2 className="w-3 h-3" />
            Clear All
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {history.map((entry) => {
          const isFraud = entry.result === "fraud"
          return (
            <button
              key={entry.id}
              onClick={() => onSelectEntry?.(entry)}
              className={cn(
                "text-xs rounded-full px-3 py-1 font-semibold transition-all",
                "hover:scale-105 active:scale-100 cursor-pointer",
                isFraud
                  ? "bg-red-100 text-red-700 border border-red-300 hover:bg-red-200"
                  : "bg-green-100 text-green-700 border border-green-300 hover:bg-green-200"
              )}
            >
              {isFraud ? "⚠️ Fraud" : "✓ Safe"} • {formatPercent(entry.confidence)}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default History

