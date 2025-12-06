const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000"

async function handleResponse(response) {
  const contentType = response.headers.get("content-type") || ""
  const isJson = contentType.includes("application/json")
  
  const text = await response.text()
  let data = null
  
  if (isJson && text) {
    try {
      data = JSON.parse(text)
    } catch (e) {
      throw new Error("Invalid JSON response")
    }
  }
  
  if (!response.ok) {
    const message = (data && (data.error || data.message)) || text || `HTTP ${response.status}`
    throw new Error(message)
  }
  
  if (!data) {
    throw new Error("Empty response from server")
  }
  
  return data
}

export async function predictText(text) {
  const response = await fetch(`${API_BASE}/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  })
  
  return handleResponse(response)
}

export async function predictAudio(audioFile) {
  const formData = new FormData()
  formData.append("audio_file", audioFile)
  
  const response = await fetch(`${API_BASE}/predict`, {
    method: "POST",
    body: formData,
  })
  
  return handleResponse(response)
}

