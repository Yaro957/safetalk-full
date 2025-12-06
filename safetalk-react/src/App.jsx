import { useState } from "react"
import { BrowserRouter } from "react-router-dom"
import SafeTalkLoader from "./components/SafeTalkLoader"
import AnimatedRoutes from "./components/AnimatedRoutes"

function App() {
  const [showLoader, setShowLoader] = useState(true)

  return (
    <>
      {showLoader ? (
        <SafeTalkLoader onComplete={() => setShowLoader(false)} />
      ) : (
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      )}
    </>
  )
}

export default App

