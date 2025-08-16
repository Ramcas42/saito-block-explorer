import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, RefreshCw, AlertCircle } from 'lucide-react'
import { useCoinGecko } from '../hooks/useApi'
import { APP_CONFIG } from '../config/api'

/**
 * Trending token interface
 */
interface TrendingToken {
  symbol: string
  name: string
  coingeckoId: string
  price?: number
  change24h?: number
  loading?: boolean
  error?: string
}

/**
 * Trending Section Component
 * 
 * Displays trending cryptocurrency prices with real-time data.
 * Shows price changes, percentage gains/losses, and auto-refresh functionality.
 * 
 * @component
 * @returns {JSX.Element} Trending tokens section
 */
function TrendingSection() {
  const [tokens, setTokens] = useState<TrendingToken[]>(APP_CONFIG.TRENDING_TOKENS)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  // Fetch price data for all trending tokens
  const fetchTokenPrices = async () => {
    const tokenIds = tokens.map(token => token.coingeckoId).join(',')
    
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${tokenIds}&vs_currencies=usd&include_24hr_change=true`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch price data')
      }
      
      const data = await response.json()
      
      // Update tokens with price data
      setTokens(prevTokens => 
        prevTokens.map(token => ({
          ...token,
          price: data[token.coingeckoId]?.usd,
          change24h: data[token.coingeckoId]?.usd_24h_change,
          loading: false,
          error: undefined
        }))
      )
      
      setLastUpdated(new Date())
    } catch (error) {
      console.error('Error fetching token prices:', error)
      // Set error state for all tokens
      setTokens(prevTokens => 
        prevTokens.map(token => ({
          ...token,
          loading: false,
          error: 'Failed to fetch price data'
        }))
      )
    }
  }

  // Initial fetch and auto-refresh
  useEffect(() => {
    fetchTokenPrices()
    
    const interval = setInterval(() => {
      fetchTokenPrices()
    }, APP_CONFIG.REFRESH_INTERVALS.TRENDING_DATA)
    
    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    setTokens(prevTokens => 
      prevTokens.map(token => ({ ...token, loading: true }))
    )
    fetchTokenPrices()
  }

  const formatPrice = (price: number | undefined) => {
    if (price === undefined) return 'N/A'
    if (price < 0.01) return `$${price.toFixed(6)}`
    if (price < 1) return `$${price.toFixed(4)}`
    if (price < 100) return `$${price.toFixed(2)}`
    return `$${price.toFixed(2)}`
  }

  const formatChange = (change: number | undefined) => {
    if (change === undefined) return 'N/A'
    const sign = change >= 0 ? '+' : ''
    return `${sign}${change.toFixed(2)}%`
  }

  return (
    <div className="card">
      <div className="card-header">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-saito-600" />
            Trending Tokens
          </h2>
          <button
            onClick={handleRefresh}
            className="p-2 text-gray-500 hover:text-saito-600 transition-colors"
            aria-label="Refresh prices"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Last updated: {lastUpdated.toLocaleTimeString()}
        </p>
      </div>
      
      <div className="card-content">
        <div className="space-y-3">
          {tokens.map((token) => (
            <div
              key={token.symbol}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-dark-700 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-600 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-saito-600 to-saito-700 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                  {token.symbol.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">
                    {token.symbol}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {token.name}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                {token.loading ? (
                  <div className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin text-saito-600" />
                    <span className="text-sm text-gray-500">Loading...</span>
                  </div>
                ) : token.error ? (
                  <div className="flex items-center gap-2 text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-sm">Error</span>
                  </div>
                ) : (
                  <>
                    <div className="font-semibold text-gray-900 dark:text-gray-100">
                      {formatPrice(token.price)}
                    </div>
                    <div className={`text-sm font-medium flex items-center gap-1 ${
                      token.change24h && token.change24h >= 0 
                        ? 'text-green-600 dark:text-green-400' 
                        : 'text-red-600 dark:text-red-400'
                    }`}>
                      {token.change24h && token.change24h >= 0 ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      {formatChange(token.change24h)}
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Data provided by CoinGecko
          </p>
        </div>
      </div>
    </div>
  )
}

export default TrendingSection
