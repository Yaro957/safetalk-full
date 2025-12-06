# SafeTalk Frontend - Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- npm, yarn, or pnpm package manager

## Installation Steps

1. **Navigate to the project directory:**
   ```bash
   cd safetalk-react
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   Create a `.env` file in the root directory with:
   ```env
   VITE_API_BASE=http://localhost:5000
   ```
   (Adjust the URL if your Flask backend runs on a different port)

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:5173`

## Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Project Structure

```
safetalk-react/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Page components (Home, Dashboard)
│   ├── lib/             # Utilities (API, storage, utils)
│   ├── styles/          # Global CSS with Tailwind
│   ├── App.tsx          # Main app with routing
│   └── main.tsx         # Entry point
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS config
└── tsconfig.json        # TypeScript config
```

## Features

✅ Text fraud detection  
✅ Audio fraud detection  
✅ Analytics dashboard  
✅ Local storage history  
✅ Responsive design  
✅ Modern UI with Tailwind CSS  

## Troubleshooting

- **Port already in use**: Change the port in `vite.config.ts` or use `npm run dev -- --port 3000`
- **API connection errors**: Verify your Flask backend is running and check `VITE_API_BASE` in `.env`
- **TypeScript errors**: Run `npm install` to ensure all dependencies are installed

