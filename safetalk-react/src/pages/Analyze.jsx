import { useState } from "react"
import { FileText, FileAudio, X, Loader2 } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ResultCard from "@/components/ResultCard"
import History from "@/components/History"
import { predictText, predictAudio } from "@/lib/api"
import { saveToHistory } from "@/lib/storage"

const Analyze = () => {
  const [activeTab, setActiveTab] = useState("text")
  const [textInput, setTextInput] = useState("")
  const [audioFile, setAudioFile] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)
  const [dragActive, setDragActive] = useState(false)

  const analyzeText = async () => {
    if (!textInput.trim()) {
      setError("Please enter some text to analyze")
      return
    }

    setAnalyzing(true)
    setError(null)
    setResult(null)

    try {
      const response = await predictText(textInput.trim())
      setResult(response)
      saveToHistory({
        type: "text",
        preview: textInput.slice(0, 100),
        result: response.label,
        confidence: response.confidence,
        transcription: response.transcription,
        keywords: response.keywords,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze text")
    } finally {
      setAnalyzing(false)
    }
  }

  const analyzeAudio = async () => {
    if (!audioFile) {
      setError("Please upload an audio file")
      return
    }

    setAnalyzing(true)
    setError(null)
    setResult(null)

    try {
      const response = await predictAudio(audioFile)
      setResult(response)
      saveToHistory({
        type: "audio",
        preview: audioFile.name,
        result: response.label,
        confidence: response.confidence,
        transcription: response.transcription,
        keywords: response.keywords,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze audio")
    } finally {
      setAnalyzing(false)
    }
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      const file = files[0]
      if (file.type.startsWith("audio/") || file.name.match(/\.(mp3|wav|m4a|ogg)$/i)) {
        setAudioFile(file)
        setError(null)
      } else {
        setError("Invalid file type - please upload an audio file")
      }
    }
  }

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.type.startsWith("audio/") || file.name.match(/\.(mp3|wav|m4a|ogg)$/i)) {
        setAudioFile(file)
        setError(null)
      } else {
        setError("Invalid file type - please upload an audio file")
      }
    }
  }

  const handleHistorySelect = (entry) => {
    setResult({
      label: entry.result,
      confidence: entry.confidence,
      transcription: entry.transcription,
      keywords: entry.keywords,
    })
    // Scroll to result
    setTimeout(() => {
      const resultElement = document.getElementById("result-card")
      resultElement?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 100)
  }

  const clearText = () => {
    setTextInput("")
    setResult(null)
    setError(null)
  }

  const clearAudio = () => {
    setAudioFile(null)
    setResult(null)
    setError(null)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Fraud Detection & Analysis System
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Submit suspicious messages or audio recordings for AI-powered analysis. 
            SafeTalk uses machine learning to help identify potential fraud attempts and scam patterns.
          </p>
        </div>

        {/* Analysis Card */}
        <div className="card-container mb-6">
          {/* Tabs */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => {
                setActiveTab("text")
                setError(null)
              }}
              className={`flex-1 px-4 py-3 rounded-xl border-2 text-sm sm:text-base font-semibold transition-all duration-300 ${
                activeTab === "text"
                  ? "bg-primary border-primary text-white shadow-md"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              <FileText className="w-4 h-4 inline mr-2" />
              Text Input
            </button>
            <button
              onClick={() => {
                setActiveTab("audio")
                setError(null)
              }}
              className={`flex-1 px-4 py-3 rounded-xl border-2 text-sm sm:text-base font-semibold transition-all duration-300 ${
                activeTab === "audio"
                  ? "bg-primary border-primary text-white shadow-md"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              <FileAudio className="w-4 h-4 inline mr-2" />
              Audio Upload
            </button>
          </div>

          {/* Text Mode */}
          {activeTab === "text" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-800">
                  Enter Text to Analyze
                </label>
                <textarea
                  placeholder="Enter suspicious message, SMS, email, or WhatsApp content for AI analysis..."
                  className="w-full resize-y rounded-xl border-2 border-gray-300 shadow-sm p-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-gray-50 placeholder-gray-500 text-sm sm:text-base transition-all duration-300 min-h-[140px]"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  rows={6}
                />
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={analyzeText}
                  disabled={analyzing || !textInput.trim()}
                  className="gradient-btn"
                >
                  {analyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 inline mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Detect Fraud"
                  )}
                </button>
                {textInput && (
                  <button
                    onClick={clearText}
                    className="px-4 py-2 rounded-xl border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Audio Mode */}
          {activeTab === "audio" && (
            <div className="space-y-4">
              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
                  dragActive
                    ? "drag-active"
                    : "border-gray-400 bg-gradient-to-br from-gray-50 to-gray-100 hover:bg-white hover:border-primary"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => document.getElementById("audio-upload")?.click()}
              >
                <FileAudio className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="font-bold text-gray-800 text-base sm:text-lg mb-1">
                  {audioFile ? audioFile.name : "Upload Audio Evidence"}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Supported formats: WAV, MP3, M4A (Max 10MB)
                </p>
                <input
                  type="file"
                  id="audio-upload"
                  accept=".wav,.mp3,.m4a,.ogg"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                {audioFile && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      clearAudio()
                    }}
                    className="mt-2 text-fraud hover:text-fraud/80"
                  >
                    <X className="w-5 h-5 inline" />
                  </button>
                )}
              </div>
              {audioFile && (
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <audio controls className="w-full rounded-lg shadow-sm">
                    <source src={URL.createObjectURL(audioFile)} />
                    Your browser does not support the audio element.
                  </audio>
                </div>
              )}
              <button
                onClick={analyzeAudio}
                disabled={analyzing || !audioFile}
                className="gradient-btn w-full"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 inline mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze Audio"
                )}
              </button>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="mt-4 p-4 bg-red-50 border-2 border-red-300 rounded-xl text-red-700 text-sm">
              <strong>Error:</strong> {error}
            </div>
          )}

          {/* Loading State */}
          {analyzing && (
            <div className="mt-6 p-6 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-800">Analyzing with AI...</span>
                <span className="text-sm text-gray-600">Please wait</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="gradient-progress h-2 rounded-full animate-pulse" style={{ width: "66%" }} />
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        {result && !analyzing && (
          <div id="result-card" className="mb-6">
            <ResultCard result={result} />
          </div>
        )}

        {/* History */}
        <History onSelectEntry={handleHistorySelect} />
      </main>

      <Footer />
    </div>
  )
}

export default Analyze

