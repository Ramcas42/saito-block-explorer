import { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'

/**
 * Layout component props interface
 */
interface LayoutProps {
  /** Child components to render within the layout */
  children: ReactNode
}

/**
 * Main Layout Component
 * 
 * Provides the overall page structure including:
 * - Geometric background pattern (isometric cubes)
 * - Responsive gradient background
 * - Header navigation
 * - Main content area
 * - Footer
 * 
 * The layout uses a dark/light theme system with Saito purple branding
 * and includes a subtle geometric pattern overlay for visual interest.
 * 
 * @component
 * @param {LayoutProps} props - Component props
 * @param {ReactNode} props.children - Child components to render
 * @returns {JSX.Element} The complete page layout
 */
function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-saito-50 to-purple-100 dark:from-saito-dark-950 dark:via-saito-900 dark:to-saito-800 relative overflow-hidden">
      {/* Geometric Background Pattern */}
      {/* 
        SVG pattern overlay creating isometric cube shapes
        - Opacity varies between light (5%) and dark (10%) themes
        - Uses Saito purple colors that adapt to theme
        - Pattern repeats seamlessly across the viewport
        - Non-interactive (pointer-events-none)
      */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="geometric-pattern"
              x="0"
              y="0"
              width="60"
              height="52"
              patternUnits="userSpaceOnUse"
            >
              {/* Isometric cube shape - creates 3D cube illusion */}
              <path
                d="M30 0 L45 8.66 L45 26 L30 34.64 L15 26 L15 8.66 Z M30 0 L30 17.32 L45 26 M30 0 L30 17.32 L15 26"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="text-saito-600 dark:text-saito-400"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#geometric-pattern)" />
        </svg>
      </div>
      
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout
