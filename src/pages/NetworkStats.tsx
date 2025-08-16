import { ArrowLeft, BarChart3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import NetworkStatsComponent from '../components/NetworkStats'

/**
 * Network Statistics Page
 * 
 * Dedicated page for displaying comprehensive blockchain network statistics.
 * Features a full-width layout optimized for viewing detailed network metrics.
 * 
 * @component
 * @returns {JSX.Element} Network statistics page
 */
function NetworkStats() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          to="/"
          className="p-2 bg-gray-100 dark:bg-dark-800 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-saito-600 to-saito-700 rounded-lg shadow-lg">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gradient">Network Statistics</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Comprehensive blockchain metrics and market data
            </p>
          </div>
        </div>
      </div>

      {/* Network Statistics Component */}
      <NetworkStatsComponent />
    </div>
  )
}

export default NetworkStats
