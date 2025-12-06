const Footer = () => {
  const apiBase = import.meta.env.VITE_API_BASE || "http://localhost:5000"
  
  return (
    <footer className="bg-primary text-white py-10 mt-16 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-sm">
          <div>
            <h3 className="font-bold mb-3 text-saffron text-lg">Important Links</h3>
            <ul className="space-y-2 text-blue-200">
              <li>
                <a href="#" className="hover:text-saffron transition-all duration-300 hover:pl-2 inline-block">
                  • What is Phishing?
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-saffron transition-all duration-300 hover:pl-2 inline-block">
                  • How to Identify Scam Calls
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-saffron transition-all duration-300 hover:pl-2 inline-block">
                  • Online Safety Tips
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-saffron transition-all duration-300 hover:pl-2 inline-block">
                  • Understanding AI in Fraud Detection
                </a>
              </li>
              <li>
                <a 
                  href="https://cybercrime.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-saffron transition-all duration-300 hover:pl-2 inline-block"
                >
                  • Report Cybercrime: cybercrime.gov.in
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-3 text-saffron text-lg">Disclaimer</h3>
            <p className="text-blue-200 text-xs sm:text-sm leading-relaxed">
              This is an academic group project created for educational purposes. 
              The AI analysis is experimental and should not be considered as professional 
              security advice. Always verify suspicious activities with proper authorities 
              and cybersecurity experts.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-3 text-saffron text-lg">Backend API</h3>
            <p className="text-blue-200 text-xs sm:text-sm leading-relaxed">
              API Base: <code className="bg-white/10 px-2 py-1 rounded">{apiBase}</code>
            </p>
            <p className="text-blue-200 text-xs sm:text-sm leading-relaxed mt-2">
              Built with ❤️ by SafeTalk
            </p>
          </div>
        </div>
        <div className="mt-8 pt-5 border-t border-blue-700 text-center text-xs sm:text-sm text-gray-400">
          © 2025 SafeTalk Project. An Academic Initiative. | Version 1.0
        </div>
      </div>
    </footer>
  )
}

export default Footer

