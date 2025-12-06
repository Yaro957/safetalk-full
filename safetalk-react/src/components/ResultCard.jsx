import { AlertTriangle, Shield, Copy } from "lucide-react"
import { formatPercent } from "@/lib/utils"
import { useState } from "react"

const ResultCard = ({ result }) => {
  const [copied, setCopied] = useState(false)
  const isFraud = result.label === "fraud"
  const confidencePercent = Math.round(result.confidence * 100)

  const handleCopy = async () => {
    if (result.transcription) {
      try {
        await navigator.clipboard.writeText(result.transcription)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch (err) {
        console.error("Failed to copy:", err)
      }
    }
  }

  return (
    <div className={`card-container border-l-4 ${
      isFraud ? "border-fraud bg-red-50/50" : "border-safe bg-green-50/50"
    }`}>
      {/* Badge */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <div
          className={`inline-flex items-center gap-2 px-6 py-2 rounded-lg font-bold text-sm ${
            isFraud
              ? "bg-fraud text-white shadow-md"
              : "bg-safe text-white shadow-md"
          }`}
        >
          {isFraud ? (
            <>
              <AlertTriangle className="w-5 h-5" />
              <span>🚨 FRAUD DETECTED</span>
            </>
          ) : (
            <>
              <Shield className="w-5 h-5" />
              <span>✅ SAFE</span>
            </>
          )}
        </div>
      </div>

      {/* Confidence Bar */}
      <div className="mb-5">
        <div className="flex items-center justify-between text-sm mb-3">
          <span className="font-bold text-gray-800">Confidence</span>
          <span className="text-gray-600 font-semibold">
            {formatPercent(result.confidence)}
          </span>
        </div>
        <div className="h-3 w-full bg-gray-200 border border-gray-300 rounded-full overflow-hidden shadow-inner">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isFraud ? "bg-gradient-to-r from-fraud to-red-600" : "bg-gradient-to-r from-safe to-green-600"
            }`}
            style={{ width: `${confidencePercent}%` }}
          />
        </div>
      </div>

      {/* Keywords */}
      {result.keywords && result.keywords.length > 0 && (
        <div className="mb-5">
          <div className="text-sm font-bold text-gray-800 mb-3">
            Suspicious Keywords Identified
          </div>
          <div className="flex flex-wrap gap-2">
            {result.keywords.map((keyword, idx) => (
              <span
                key={idx}
                className="bg-orange-100 text-orange-800 border border-orange-300 rounded-full px-3 py-1 text-sm font-semibold"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Transcription */}
      {result.transcription && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-bold text-gray-800">Content Analysis</div>
            <button
              onClick={handleCopy}
              className="text-xs sm:text-sm text-primary hover:text-primary/80 font-bold hover:underline transition-all duration-200 flex items-center gap-1"
            >
              <Copy className="w-3 h-3" />
              {copied ? "Copied!" : "Copy Text"}
            </button>
          </div>
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 max-h-48 overflow-auto text-xs sm:text-sm text-gray-800 border-2 border-gray-300 font-mono shadow-inner">
            {result.transcription}
          </div>
        </div>
      )}
    </div>
  )
}

export default ResultCard

