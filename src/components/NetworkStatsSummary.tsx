import { useState, useEffect } from 'react'
import { Activity, Users, Zap, TrendingUp, RefreshCw, AlertCircle } from 'lucide-react'
import { useBlockCount } from '../hooks/useApi'

/**
 * Network statistics interface
 */
interface NetworkStats {
  totalBlocks: number
  totalTransactions: number
  activeValidators: number
  networkTPS: number
  lastUpdated: Date
}

/**
 * Network Stats Summary Component
 * 
 * Displays key network statistics including:
 * - Total blocks mined
 * - Total transactions processed
 * - Active validators
 * - Network TPS (transactions per second)
 * 
 * @component
 * @returns {JSX.Element} Network statistics summary
 */
function NetworkStatsSummary() {
  const [stats, setStats] = useState<NetworkStats>({
    totalBlocks: 0,
    totalTransactions: 0,
    activeValidators: 1847, // Mock data for now
    networkTPS: 2847, // Mock data for now
    lastUpdated: new Date()
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch block count
  const { data: blockCount, loading: countLoading, error: countError, refetch: refetchCount } = useBlockCount()

  // Update stats when block count changes
  useEffect(() => {
    if (blockCount !== null) {
      setStats(prev => ({
        ...prev,
        totalBlocks: blockCount,
        lastUpdated: new Date()
      }))
      setLoading(false)
    }
  }, [blockCount])

  // Handle errors
  useEffect(() => {
    if (countError) {
      setError(countError)
      setLoading(false)
    }
  }, [countError])

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetchCount()
    }, 30000)

    return () => clearInterval(interval)
  }, [refetchCount])

  const handleRefresh = () => {
    setLoading(true)
    setError(null)
    refetchCount()
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`
    }
    return num.toLocaleString()
  }

  if (loading) {
    return (
      <div className="card">
        <div className="card-header">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Activity className="w-5 h-5 text-saito-600" />
            Network Overview
          </h2>
        </div>
        <div className="card-content">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-20 mb-2"></div>
                <div className="h-8 bg-gray-200 dark:bg-dark-700 rounded w-16"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="card">
        <div className="card-header">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Activity className="w-5 h-5 text-saito-600" />
            Network Overview
          </h2>
        </div>
        <div className="card-content">
          <div className="text-center py-8">
            <div className="text-red-500 mb-4">
              <AlertCircle className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Failed to Load Network Stats</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {error || 'Unable to fetch network information'}
            </p>
            <button
              onClick={handleRefresh}
              className="btn-primary flex items-center gap-2 mx-auto"
            >
              <RefreshCw className="w-4 h-4" />
              Retry
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="card-header">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Activity className="w-5 h-5 text-saito-600" />
            Network Overview
          </h2>
          <button
            onClick={handleRefresh}
            className="p-2 text-gray-500 hover:text-saito-600 transition-colors"
            aria-label="Refresh network stats"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Last updated: {stats.lastUpdated.toLocaleTimeString()}
        </p>
      </div>
      
      <div className="card-content">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {/* Total Blocks */}
          <div className="text-center">
            <div className="w-12 h-12 bg-saito-100 dark:bg-saito-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Activity className="w-6 h-6 text-saito-600 dark:text-saito-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {formatNumber(stats.totalBlocks)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Total Blocks
            </div>
          </div>

          {/* Total Transactions */}
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {formatNumber(stats.totalTransactions)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Transactions
            </div>
          </div>

          {/* Active Validators */}
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {formatNumber(stats.activeValidators)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Validators
            </div>
          </div>

          {/* Network TPS */}
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Zap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {formatNumber(stats.networkTPS)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              TPS
            </div>
          </div>
        </div>

        {/* Network Status */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-dark-600">
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-600 dark:text-green-400 font-medium">
              Network Online
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NetworkStatsSummary
