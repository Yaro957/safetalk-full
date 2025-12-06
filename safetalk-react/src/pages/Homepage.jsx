import { Link } from "react-router-dom"
import { Shield, Globe, Brain, Mic, Zap, BarChart3, Code, Rocket, FileText, FileAudio, CheckCircle, Beaker } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

const Homepage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-white to-govgreen/5 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-6">
            SafeTalk — Multilingual AI Fraud Detection
          </h1>
          <p className="text-xl sm:text-2xl text-gray-700 max-w-3xl mx-auto mb-8">
            AI-driven communication safety system that detects phishing, scams, and fraudulent content 
            across text and audio in real time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/analyze"
              className="gradient-btn text-lg px-8 py-4 inline-flex items-center justify-center gap-2"
            >
              <FileText className="w-5 h-5" />
              Start Analysis
            </Link>
            <Link
              to="/analyze"
              className="bg-white border-2 border-primary text-primary font-semibold px-8 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-2"
            >
              <FileAudio className="w-5 h-5" />
              Check Text / Upload Audio
            </Link>
          </div>
        </div>
      </section>

      {/* System Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-primary mb-12">
            System Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card-container text-center">
              <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Multilingual Support</h3>
              <p className="text-gray-600">English, Hindi, Marathi</p>
            </div>
            <div className="card-container text-center">
              <Shield className="w-12 h-12 text-fraud mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Fraud Detection</h3>
              <p className="text-gray-600">Phishing, deception, unsafe content</p>
            </div>
            <div className="card-container text-center">
              <Mic className="w-12 h-12 text-saffron mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Text + Audio</h3>
              <p className="text-gray-600">Works on both formats</p>
            </div>
            <div className="card-container text-center">
              <Zap className="w-12 h-12 text-govgreen mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Real-time Analysis</h3>
              <p className="text-gray-600">Instant SAFE / FRAUD classification</p>
            </div>
          </div>
        </div>
      </section>

      {/* How SafeTalk Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-primary mb-12">
            How SafeTalk Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-10 h-10 text-primary" />
              </div>
              <div className="text-4xl font-bold text-primary mb-2">1</div>
              <h3 className="text-xl font-bold mb-3">Input Text or Audio</h3>
              <p className="text-gray-600">Submit suspicious content in any supported language (English, Hindi, Marathi)</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-saffron/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Brain className="w-10 h-10 text-saffron" />
              </div>
              <div className="text-4xl font-bold text-saffron mb-2">2</div>
              <h3 className="text-xl font-bold mb-3">AI Processes Content</h3>
              <p className="text-gray-600">NLP, LSTM classification, keyword analysis, and speech-to-text processing</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-govgreen/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-govgreen" />
              </div>
              <div className="text-4xl font-bold text-govgreen mb-2">3</div>
              <h3 className="text-xl font-bold mb-3">Get Instant Results</h3>
              <p className="text-gray-600">Receive SAFE / FRAUD classification with confidence score and fraud indicators</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-primary mb-12">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card-container">
              <Globe className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Multilingual NLP</h3>
              <p className="text-gray-600">Supports English, Hindi, and Marathi languages</p>
            </div>
            <div className="card-container">
              <Brain className="w-10 h-10 text-saffron mb-4" />
              <h3 className="text-xl font-bold mb-2">Deep Learning LSTM Model</h3>
              <p className="text-gray-600">TensorFlow/Keras-based neural network for accurate classification</p>
            </div>
            <div className="card-container">
              <Mic className="w-10 h-10 text-govgreen mb-4" />
              <h3 className="text-xl font-bold mb-2">Speech Recognition</h3>
              <p className="text-gray-600">Google Speech Recognition for audio transcription</p>
            </div>
            <div className="card-container">
              <FileText className="w-10 h-10 text-fraud mb-4" />
              <h3 className="text-xl font-bold mb-2">Fraud Keyword Dataset</h3>
              <p className="text-gray-600">500+ fraud indicators and suspicious patterns</p>
            </div>
            <div className="card-container">
              <BarChart3 className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">1306-Entry Labeled Dataset</h3>
              <p className="text-gray-600">Comprehensive training data for high accuracy</p>
            </div>
            <div className="card-container">
              <Zap className="w-10 h-10 text-saffron mb-4" />
              <h3 className="text-xl font-bold mb-2">Real-time API</h3>
              <p className="text-gray-600">Fast Flask backend with instant response times</p>
            </div>
          </div>
        </div>
      </section>

      {/* Model Performance */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-govgreen/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-primary mb-12">
            Model Performance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card-container text-center bg-white/80">
              <div className="text-5xl font-bold text-primary mb-2">96.8%</div>
              <h3 className="text-lg font-semibold mb-2">Accuracy</h3>
              <p className="text-sm text-gray-600">High precision classification</p>
            </div>
            <div className="card-container text-center bg-white/80">
              <div className="text-5xl font-bold text-saffron mb-2">3</div>
              <h3 className="text-lg font-semibold mb-2">Languages</h3>
              <p className="text-sm text-gray-600">English, Hindi, Marathi</p>
            </div>
            <div className="card-container text-center bg-white/80">
              <div className="text-5xl font-bold text-govgreen mb-2">2</div>
              <h3 className="text-lg font-semibold mb-2">Formats</h3>
              <p className="text-sm text-gray-600">Text + Audio support</p>
            </div>
            <div className="card-container text-center bg-white/80">
              <div className="text-5xl font-bold text-fraud mb-2">✓</div>
              <h3 className="text-lg font-semibold mb-2">Reliable</h3>
              <p className="text-sm text-gray-600">Production-ready system</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              <strong>Precision:</strong> High | <strong>Recall:</strong> Excellent | <strong>F1-Score:</strong> Optimized
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-primary mb-12">
            Tech Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="card-container text-center">
              <Beaker className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="font-bold">Flask</h3>
              <p className="text-sm text-gray-600">Backend</p>
            </div>
            <div className="card-container text-center">
              <Brain className="w-10 h-10 text-saffron mx-auto mb-3" />
              <h3 className="font-bold">TensorFlow</h3>
              <p className="text-sm text-gray-600">LSTM Model</p>
            </div>
            <div className="card-container text-center">
              <Mic className="w-10 h-10 text-govgreen mx-auto mb-3" />
              <h3 className="font-bold">Speech API</h3>
              <p className="text-sm text-gray-600">Google STT</p>
            </div>
            <div className="card-container text-center">
              <Code className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="font-bold">React</h3>
              <p className="text-sm text-gray-600">Frontend</p>
            </div>
            <div className="card-container text-center">
              <Code className="w-10 h-10 text-saffron mx-auto mb-3" />
              <h3 className="font-bold">Tailwind</h3>
              <p className="text-sm text-gray-600">Styling</p>
            </div>
            <div className="card-container text-center">
              <Code className="w-10 h-10 text-govgreen mx-auto mb-3" />
              <h3 className="font-bold">NLP</h3>
              <p className="text-sm text-gray-600">Processing</p>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-600">
            <p>Tokenization • Padding • Label Encoding • Real-time Processing</p>
          </div>
        </div>
      </section>

      {/* Future Enhancements */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-primary mb-12">
            Future Enhancements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card-container">
              <Rocket className="w-8 h-8 text-saffron mb-3" />
              <h3 className="text-lg font-bold mb-2">Advanced Models</h3>
              <p className="text-gray-600">mBERT / IndicBERT / GPT-based upgrades</p>
            </div>
            <div className="card-container">
              <Brain className="w-8 h-8 text-primary mb-3" />
              <h3 className="text-lg font-bold mb-2">Explainable AI</h3>
              <p className="text-gray-600">LIME/SHAP for transparency</p>
            </div>
            <div className="card-container">
              <BarChart3 className="w-8 h-8 text-govgreen mb-3" />
              <h3 className="text-lg font-bold mb-2">Pattern Mining</h3>
              <p className="text-gray-600">Advanced fraud pattern detection</p>
            </div>
            <div className="card-container">
              <Code className="w-8 h-8 text-primary mb-3" />
              <h3 className="text-lg font-bold mb-2">Browser Extension</h3>
              <p className="text-gray-600">Real-time web protection</p>
            </div>
            <div className="card-container">
              <Zap className="w-8 h-8 text-saffron mb-3" />
              <h3 className="text-lg font-bold mb-2">Mobile App</h3>
              <p className="text-gray-600">iOS and Android support</p>
            </div>
            <div className="card-container">
              <Shield className="w-8 h-8 text-govgreen mb-3" />
              <h3 className="text-lg font-bold mb-2">Enterprise Integration</h3>
              <p className="text-gray-600">API for business solutions</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Protect Yourself?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Start analyzing suspicious content now with our AI-powered fraud detection system
          </p>
          <Link
            to="/analyze"
            className="gradient-btn text-lg px-8 py-4 inline-flex items-center gap-2"
          >
            <Shield className="w-5 h-5" />
            Start Analysis Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Homepage

