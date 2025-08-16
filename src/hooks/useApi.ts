import { useState, useEffect, useCallback, useRef } from 'react'
import { handleError, createRetryFunction } from '../utils/errorHandling'
import { COINGECKO_CONFIG, SAITO_EXPLORER_CONFIG, buildCoinGeckoUrl, buildSaitoExplorerUrl } from '../config/api'

/**
 * API response interface
 */
interface ApiResponse<T> {
  data: T | null
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
}

/**
 * Custom hook for making API calls with caching and error handling
 * 
 * @param url - API endpoint URL
 * @param options - Fetch options
 * @param cacheTime - Cache duration in milliseconds (default: 5 minutes)
 * @returns API response with data, loading state, error, and refetch function
 */
export function useApi<T>(
  url: string,
  options: RequestInit = {},
  cacheTime: number = 5 * 60 * 1000
): ApiResponse<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const cacheRef = useRef<Map<string, { data: T; timestamp: number }>>(new Map())

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      // Check cache first
      const cached = cacheRef.current.get(url)
      if (cached && Date.now() - cached.timestamp < cacheTime) {
        setData(cached.data)
        setLoading(false)
        return
      }

      // Create retry function with exponential backoff
      const retryFetch = createRetryFunction(
        async () => {
          const response = await fetch(url, {
            ...options,
            headers: {
              'Content-Type': 'application/json',
              ...options.headers,
            },
          })

          if (response.status === 429) {
            // Rate limited - use cached data if available
            const cached = cacheRef.current.get(url)
            if (cached && Date.now() - cached.timestamp < cacheTime * 2) {
              console.log('Rate limited, using cached data for:', url)
              return cached.data
            }
            throw new Error('Rate limited and no cached data available')
          }

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`)
          }

          const result = await response.json()
          return result
        },
        2, // max retries (reduced to avoid rate limiting)
        2000 // base delay (increased to be more conservative)
      )

      const result = await retryFetch()
      
      // Cache the result
      cacheRef.current.set(url, { data: result, timestamp: Date.now() })
      
      setData(result)
    } catch (err) {
      const errorInfo = handleError(err, 'useApi')
      setError(errorInfo.message)
    } finally {
      setLoading(false)
    }
  }, [url, options, cacheTime])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { data, loading, error, refetch: fetchData }
}

/**
 * Hook for CoinGecko API calls
 */
export function useCoinGecko<T>(endpoint: string, params?: Record<string, string | number>): ApiResponse<T> {
  const url = buildCoinGeckoUrl(endpoint, params)
  return useApi<T>(url, {}, 5 * 60 * 1000) // 5 minute cache for price data to reduce rate limiting
}

/**
 * Hook for Saito Explorer API calls
 */
export function useSaitoExplorer<T>(endpoint: string, params?: Record<string, string | number>): ApiResponse<T> {
  const url = buildSaitoExplorerUrl(endpoint, params)
  return useApi<T>(url, {}, 30 * 1000) // 30 second cache for block data
}

/**
 * Hook for fetching SAITO price data
 */
export function useSaitoPrice() {
  return useCoinGecko<{ saito: { usd: number; usd_24h_change: number; last_updated_at: number } }>(
    '/simple/price',
    {
      ids: 'saito',
      vs_currencies: 'usd',
      include_24hr_change: 'true',
      include_last_updated_at: 'true'
    }
  )
}

/**
 * Hook for fetching SAITO chart data
 */
export function useSaitoChart(days: number) {
  return useCoinGecko<{ prices: [number, number][] }>(
    '/coins/saito/market_chart',
    {
      vs_currency: 'usd',
      days: days.toString()
    }
  )
}

/**
 * Hook for fetching latest block count
 */
export function useBlockCount() {
  return useSaitoExplorer<number>('/api/getblockcount')
}

/**
 * Hook for fetching block hash by height
 */
export function useBlockHash(height: number) {
  return useSaitoExplorer<string>('/api/getblockhash', { index: height })
}

/**
 * Hook for fetching block details by hash
 */
export function useBlockDetails(hash: string) {
  return useSaitoExplorer<any>('/api/getblock', { hash })
}

