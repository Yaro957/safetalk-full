# SafeTalk - Fraud Detection Frontend

A modern React + Vite + TypeScript + Tailwind frontend for SafeTalk, an AI-powered fraud detection system.

## Features

- 🔍 **Text Fraud Detection** - Analyze suspicious messages, SMS, emails
- 🎙️ **Audio Fraud Detection** - Upload and analyze audio recordings
- 📊 **Analytics Dashboard** - View history and statistics
- 💾 **Local Storage** - Persistent history of analyses
- 🎨 **Modern UI** - Clean, minimal design with Tailwind CSS
- 📱 **Responsive** - Mobile-first design

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```env
VITE_API_BASE=http://localhost:5000
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
safetalk-react/
├── src/
│   ├── components/      # Reusable components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ResultCard.tsx
│   │   ├── History.tsx
│   │   └── NavLink.tsx
│   ├── pages/           # Page components
│   │   ├── Home.tsx
│   │   ├── Dashboard.tsx
│   │   └── NotFound.tsx
│   ├── lib/             # Utilities and helpers
│   │   ├── api.ts       # API client
│   │   ├── storage.ts   # LocalStorage helpers
│   │   └── utils.ts     # General utilities
│   ├── styles/          # Global styles
│   │   └── index.css
│   ├── App.tsx          # Main app component
│   └── main.tsx         # Entry point
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## API Integration

The frontend expects a Flask backend at the URL specified in `VITE_API_BASE`.

### Text Analysis
- **Endpoint**: `POST /predict`
- **Body**: `{ "text": "your message" }`
- **Response**: `{ label: "fraud" | "safe", confidence: number, transcription?: string, keywords?: string[] }`

### Audio Analysis
- **Endpoint**: `POST /predict`
- **Body**: FormData with `audio_file` key
- **Response**: Same as text analysis

## Features in Detail

### Home Page
- Tabbed interface for Text and Audio modes
- Real-time API integration
- Loading states and error handling
- Result display with confidence bars and keywords
- History sidebar

### Dashboard
- Statistics overview
- Filterable history list
- Click to view past results
- Clear history functionality

## Environment Variables

- `VITE_API_BASE` - Backend API base URL (default: `http://localhost:5000`)

## License

Academic project for educational purposes.

