import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { MoodboardProvider } from './components/Moodboard.jsx'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <MoodboardProvider>
        <App />
      </MoodboardProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
