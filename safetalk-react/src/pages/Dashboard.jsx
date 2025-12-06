import { useState, useEffect } from "react"
import { getHistory, clearHistory } from "@/lib/storage"
import { Shield, AlertTriangle, TrendingUp, BarChart3, FileText, FileAudio, Trash2 } from "lucide-react"
import { formatPercent, formatDate } from "@/lib/utils"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ResultCard from "@/components/ResultCard"

const Dashboard = () => {
  const [history, setHistory] = useState([])
  const [filter, setFilter] = useState("all")
  const [selectedEntry, setSelectedEntry] = useState(null)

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
      setSelectedEntry(null)
    }
  }

  const filteredHistory = history.filter(entry => 
    filter === "all" ? true : entry.type === filter
  )

  const stats = {
    total: history.length,
    fraudDetected: history.filter(e => e.result === "fraud").length,
    safeDetected: history.filter(e => e.result === "safe").length,
    textAnalyses: history.filter(e => e.type === "text").length,
    audioAnalyses: history.filter(e => e.type === "audio").length,
  }

  const fraudRate = stats.total > 0 ? (stats.fraudDetected / stats.total * 100).toFixed(1) : "0"
  const avgConfidence = history.length > 0 
    ? (history.reduce((sum, e) => sum + e.confidence, 0) / history.length * 100).toFixed(1)
    : "0"

  const handleSelectEntry = (entry) => {
    setSelectedEntry(entry)
    // Scroll to result
    setTimeout(() => {
      const resultElement = document.getElementById("selected-result")
      resultElement?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 100)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">Recent Analytics Dashboard</h2>
          <p className="text-gray-600">Track your fraud detection analysis history and statistics</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="card-container bg-gradient-to-br from-primary/10 to-primary/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Analyses</p>
                <p className="text-3xl font-bold">{stats.total}</p>
              </div>
              <BarChart3 className="w-10 h-10 text-primary opacity-50" />
            </div>
          </div>

          <div className="card-container bg-gradient-to-br from-fraud/10 to-fraud/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Fraud Detected</p>
                <p className="text-3xl font-bold">{stats.fraudDetected}</p>
                <p className="text-xs text-gray-500 mt-1">{fraudRate}% of total</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-fraud opacity-50" />
            </div>
          </div>

          <div className="card-container bg-gradient-to-br from-safe/10 to-safe/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Safe Content</p>
                <p className="text-3xl font-bold">{stats.safeDetected}</p>
                <p className="text-xs text-gray-500 mt-1">{(100 - parseFloat(fraudRate)).toFixed(1)}% of total</p>
              </div>
              <Shield className="w-10 h-10 text-safe opacity-50" />
            </div>
          </div>

          <div className="card-container bg-gradient-to-br from-saffron/10 to-saffron/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Avg Confidence</p>
                <p className="text-3xl font-bold">{avgConfidence}%</p>
                <p className="text-xs text-gray-500 mt-1">Across all analyses</p>
              </div>
              <TrendingUp className="w-10 h-10 text-saffron opacity-50" />
            </div>
          </div>
        </div>

        {/* Selected Result */}
        {selectedEntry && (
          <div id="selected-result" className="mb-8">
            <ResultCard
              result={{
                label: selectedEntry.result,
                confidence: selectedEntry.confidence,
                transcription: selectedEntry.transcription,
                keywords: selectedEntry.keywords,
              }}
            />
          </div>
        )}

        {/* Recent Analysis History */}
        <div className="card-container">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Recent Analysis History</h3>
            {history.length > 0 && (
              <button
                onClick={handleClearHistory}
                className="text-sm text-fraud hover:text-fraud/80 font-bold hover:underline transition-all flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </button>
            )}
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-xl border-2 text-sm font-semibold transition-all ${
                filter === "all"
                  ? "bg-primary border-primary text-white"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              All ({history.length})
            </button>
            <button
              onClick={() => setFilter("text")}
              className={`px-4 py-2 rounded-xl border-2 text-sm font-semibold transition-all ${
                filter === "text"
                  ? "bg-primary border-primary text-white"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Text ({stats.textAnalyses})
            </button>
            <button
              onClick={() => setFilter("audio")}
              className={`px-4 py-2 rounded-xl border-2 text-sm font-semibold transition-all ${
                filter === "audio"
                  ? "bg-primary border-primary text-white"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Audio ({stats.audioAnalyses})
            </button>
          </div>

          {/* History List */}
          {filteredHistory.length === 0 ? (
            <div className="text-center py-12">
              <BarChart3 className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-lg text-gray-600 mb-2">No analysis history yet</p>
              <p className="text-sm text-gray-500">Start analyzing content to see your history here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredHistory.map((entry) => {
                const isFraud = entry.result === "fraud"
                return (
                  <button
                    key={entry.id}
                    onClick={() => handleSelectEntry(entry)}
                    className={`w-full p-4 rounded-lg border-2 transition-all hover:shadow-md text-left ${
                      isFraud
                        ? "bg-red-50/50 border-red-200 hover:border-red-300"
                        : "bg-green-50/50 border-green-200 hover:border-green-300"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          {entry.type === "text" ? (
                            <FileText className="w-4 h-4 flex-shrink-0 text-gray-600" />
                          ) : (
                            <FileAudio className="w-4 h-4 flex-shrink-0 text-gray-600" />
                          )}
                          <span
                            className={`text-xs font-semibold px-2 py-1 rounded ${
                              isFraud
                                ? "bg-red-100 text-red-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {isFraud ? "Fraud" : "Safe"}
                          </span>
                          <span className="text-xs text-gray-500">
                            {formatDate(entry.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-800 truncate mb-2">
                          {entry.preview}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-600">Confidence:</span>
                          <div className="flex-1 max-w-[200px] bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                isFraud ? "bg-fraud" : "bg-safe"
                              }`}
                              style={{ width: `${entry.confidence * 100}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold">
                            {formatPercent(entry.confidence)}
                          </span>
                        </div>
                      </div>
                      {isFraud ? (
                        <AlertTriangle className="w-6 h-6 text-fraud flex-shrink-0" />
                      ) : (
                        <Shield className="w-6 h-6 text-safe flex-shrink-0" />
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Dashboard

