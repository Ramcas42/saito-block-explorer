import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

/**
 * Initialize theme from localStorage or system preference
 */
function initializeTheme(): void {
  const savedTheme = localStorage.getItem('theme')
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

/**
 * Initialize application
 */
function initializeApp(): void {
  // Initialize theme
  initializeTheme()
  
  // Add error boundary for unhandled errors
  window.addEventListener('error', (event) => {
    console.error('Unhandled error:', event.error)
  })
  
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason)
  })
}

// Initialize app before rendering
initializeApp()

/**
 * Main application entry point
 * 
 * Renders the React application with strict mode enabled for better development experience.
 * Wraps the app in BrowserRouter for client-side routing.
 */
const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
