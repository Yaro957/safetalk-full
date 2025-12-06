import { useLocation } from "react-router-dom"
import { useState, useEffect } from "react"
import { Routes, Route } from "react-router-dom"
import Homepage from "../pages/Homepage"
import Analyze from "../pages/Analyze"
import Dashboard from "../pages/Dashboard"
import NotFound from "../pages/NotFound"

const AnimatedRoutes = () => {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = useState(location)
  const [transitionStage, setTransitionStage] = useState("fadeIn")

  useEffect(() => {
    if (location !== displayLocation) {
      setTransitionStage("fadeOut")
    }
  }, [location, displayLocation])

  const onTransitionEnd = () => {
    if (transitionStage === "fadeOut") {
      setTransitionStage("fadeIn")
      setDisplayLocation(location)
    }
  }

  return (
    <div
      className={`route-transition route-transition-${transitionStage}`}
      onAnimationEnd={onTransitionEnd}
    >
      <Routes location={displayLocation}>
        <Route path="/" element={<Homepage />} />
        <Route path="/analyze" element={<Analyze />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default AnimatedRoutes

