import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Moon, Sun, Menu, X, Blocks } from 'lucide-react'

/**
 * Header component props interface
 */
interface HeaderProps {
  /** Optional className for additional styling */
  className?: string
}

/**
 * Header Component
 * 
 * Main navigation header with:
 * - Saito branding and logo
 * - Navigation menu (desktop and mobile)
 * - Theme toggle with persistence
 * - Sign in button
 * - Responsive mobile menu
 * 
 * @component
 * @param {HeaderProps} props - Component props
 * @returns {JSX.Element} Header component with navigation
 */
function Header({ className = '' }: HeaderProps) {
  const [isDark, setIsDark] = useState(() => {
    // Initialize from localStorage or system preference
    const saved = localStorage.getItem('theme')
    if (saved) {
      return saved === 'dark'
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  /**
   * Toggle between light and dark themes
   * Persists the choice in localStorage
   */
  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    
    if (newTheme) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  /**
   * Close mobile menu when clicking outside
   */
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (!target.closest('.mobile-menu-container')) {
        setIsMobileMenuOpen(false)
      }
    }

    if (isMobileMenuOpen) {
      document.addEventListener('click', handleClickOutside)
    }

    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [isMobileMenuOpen])

  /**
   * Close mobile menu when pressing Escape key
   */
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <header className={`glass-effect border-b border-gray-200 dark:border-dark-700 sticky top-0 z-50 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="p-2 bg-gradient-to-br from-saito-600 to-saito-700 rounded-lg group-hover:animate-pulse-glow transition-all duration-300 shadow-lg">
              <Blocks className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-saito-600 to-saito-700 bg-clip-text text-transparent">
                Saito
              </span>
              <span className="text-sm text-gray-600 dark:text-saito-300 -mt-1">
                Block Explorer
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-gray-700 dark:text-saito-200 hover:text-saito-600 dark:hover:text-saito-300 transition-colors"
            >
              Explorer
            </Link>
            <Link 
              to="/network-stats" 
              className="text-gray-700 dark:text-saito-200 hover:text-saito-600 dark:hover:text-saito-300 transition-colors"
            >
              Network Stats
            </Link>
            <Link 
              to="/news" 
              className="text-gray-700 dark:text-saito-200 hover:text-saito-600 dark:hover:text-saito-300 transition-colors"
            >
              News
            </Link>
            <Link 
              to="/resources" 
              className="text-gray-700 dark:text-saito-200 hover:text-saito-600 dark:hover:text-saito-300 transition-colors"
            >
              Resources
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-dark-800 hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>

            {/* Sign In Button */}
            <button className="px-4 py-2 bg-gradient-to-r from-saito-600 to-saito-700 text-white rounded-lg hover:from-saito-700 hover:to-saito-800 transition-all duration-200 shadow-lg">
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-dark-800 hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors ml-2 mobile-menu-container"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-dark-700 animate-slide-up mobile-menu-container">
            <nav className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className="text-gray-700 dark:text-saito-200 hover:text-saito-600 dark:hover:text-saito-300 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Explorer
              </Link>
              <Link 
                to="/network-stats" 
                className="text-gray-700 dark:text-saito-200 hover:text-saito-600 dark:hover:text-saito-300 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Network Stats
              </Link>
              <Link 
                to="/news" 
                className="text-gray-700 dark:text-saito-200 hover:text-saito-600 dark:hover:text-saito-300 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                News
              </Link>
              <Link 
                to="/resources" 
                className="text-gray-700 dark:text-saito-200 hover:text-saito-600 dark:hover:text-saito-300 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Resources
              </Link>
              <div className="pt-4">
                <button className="w-full px-4 py-2 bg-gradient-to-r from-saito-600 to-saito-700 text-white rounded-lg hover:from-saito-700 hover:to-saito-800 transition-all duration-200 shadow-lg">
                  Sign In
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
