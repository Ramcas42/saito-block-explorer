import { TrendingUp, TrendingDown } from 'lucide-react'

/**
 * Price data interface
 */
interface PriceData {
  /** Current price */
  price: number
  /** 24h price change percentage */
  change24h: number
  /** 24h high price */
  high24h: number
  /** 24h low price */
  low24h: number
  /** Last updated timestamp */
  lastUpdated: string
}

/**
 * Price Data Component
 * 
 * Displays current price information and 24h statistics for the SAITO token.
 * Shows price, change percentage, high/low values, and last updated time.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {PriceData | null} props.priceData - Price data to display
 * @param {boolean} props.loading - Whether the data is loading
 * @returns {JSX.Element} Price data display component
 */
function PriceData({ priceData, loading }: {
  priceData: PriceData | null
  loading: boolean
}) {
  if (loading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 dark:bg-saito-700 rounded w-32 mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-saito-700 rounded w-24"></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-gray-200 dark:bg-saito-700 rounded w-16 mb-1"></div>
              <div className="h-6 bg-gray-200 dark:bg-saito-700 rounded w-20"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (!priceData) {
    return (
      <div className="text-center text-gray-500 dark:text-saito-400 py-8">
        Unable to load price data
      </div>
    )
  }

  const isPositive = priceData.change24h >= 0

  return (
    <div className="space-y-4">
      {/* Current Price */}
      <div>
        <div className="text-3xl font-bold text-gray-900 dark:text-saito-100">
          ${priceData.price.toFixed(6)}
        </div>
        <div className={`flex items-center gap-2 text-sm ${
          isPositive ? 'text-green-600' : 'text-red-600'
        }`}>
          {isPositive ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span>
            {isPositive ? '+' : ''}{priceData.change24h.toFixed(2)}%
          </span>
          <span className="text-gray-500 dark:text-saito-400">24h</span>
        </div>
      </div>

      {/* 24h Statistics */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-xs text-gray-500 dark:text-saito-400 mb-1">
            24h High
          </div>
          <div className="text-sm font-medium text-gray-900 dark:text-saito-100">
            ${priceData.high24h.toFixed(6)}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-500 dark:text-saito-400 mb-1">
            24h Low
          </div>
          <div className="text-sm font-medium text-gray-900 dark:text-saito-100">
            ${priceData.low24h.toFixed(6)}
          </div>
        </div>
      </div>

      {/* Last Updated */}
      <div className="text-xs text-gray-500 dark:text-saito-400">
        Last updated: {priceData.lastUpdated}
      </div>
    </div>
  )
}

export default PriceData
