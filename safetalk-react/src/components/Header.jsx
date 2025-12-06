import { Shield } from "lucide-react"
import { NavLink } from "./NavLink"

const Header = () => {
  return (
    <header className="bg-primary text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-saffron" />
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                SafeTalk
              </h1>
              <p className="text-xs sm:text-sm text-blue-200">
                AI-Powered Fraud Detection System
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden sm:flex items-center gap-2">
              <NavLink
                to="/"
                className="px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                activeClassName="bg-saffron"
              >
                Home
              </NavLink>
              <NavLink
                to="/analyze"
                className="px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                activeClassName="bg-saffron"
              >
                Analyze
              </NavLink>
              <NavLink
                to="/dashboard"
                className="px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                activeClassName="bg-saffron"
              >
                Dashboard
              </NavLink>
            </nav>
          </div>
        </div>
        {/* Mobile Navigation */}
        <nav className="sm:hidden flex items-center gap-2 mt-4">
          <NavLink
            to="/"
            className="flex-1 text-center px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-colors text-sm"
            activeClassName="bg-saffron"
          >
            Home
          </NavLink>
          <NavLink
            to="/analyze"
            className="flex-1 text-center px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-colors text-sm"
            activeClassName="bg-saffron"
          >
            Analyze
          </NavLink>
          <NavLink
            to="/dashboard"
            className="flex-1 text-center px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-colors text-sm"
            activeClassName="bg-saffron"
          >
            Dashboard
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header

