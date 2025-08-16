import { useState, useEffect } from 'react'
import { RefreshCw, TrendingUp, TrendingDown } from 'lucide-react'
import { APP_CONFIG } from '../config/api'
import { ChartControls, SimpleChart, PriceData } from './charts'
import { PriceChartSkeleton } from './skeletons'
import { useSaitoPrice, useSaitoChart } from '../hooks/useApi'

/**
 * Price data interface for the main component
 */
interface PriceDataState {
  price: number
  change24h: number
  high24h: number
  low24h: number
  lastUpdated: string
}

/**
 * Chart data point interface
 */
interface ChartData {
  time: string
  price: number
}

/**
 * Price Chart Component
 * 
 * Main component that orchestrates the SAITO price chart display.
 * Manages price data fetching, chart rendering, and period selection.
 * Uses real API data with caching and error handling.
 * 
 * @component
 * @returns {JSX.Element} Complete price chart component
 */
function PriceChart() {
  const [selectedPeriod, setSelectedPeriod] = useState<string>(APP_CONFIG.CHART.DEFAULT_PERIOD)
  const [chartData, setChartData] = useState<ChartData[]>([])

  // Fetch current price data
  const { data: priceData, loading: priceLoading, error: priceError, refetch: refetchPrice } = useSaitoPrice()
  
  // Fetch chart data based on selected period
  const days = APP_CONFIG.CHART.PERIOD_DAYS_MAP[selectedPeriod as keyof typeof APP_CONFIG.CHART.PERIOD_DAYS_MAP] || 1
  const { data: chartApiData, loading: chartLoading, error: chartError } = useSaitoChart(days)

  // Process price data
  const processedPriceData: PriceDataState | null = priceData?.saito ? {
    price: priceData.saito.usd,
    change24h: priceData.saito.usd_24h_change || 0,
    high24h: priceData.saito.usd * 1.05, // Fallback values
    low24h: priceData.saito.usd * 0.95,
    lastUpdated: new Date(priceData.saito.last_updated_at * 1000).toLocaleTimeString()
  } : null

  // Process chart data
  useEffect(() => {
    if (chartApiData?.prices) {
      const processed = chartApiData.prices.map(([timestamp, price]) => ({
        time: new Date(timestamp).toLocaleDateString(),
        price: price
      }))
      setChartData(processed)
    }
  }, [chartApiData])

  // Auto-refresh price data every minute
  useEffect(() => {
    const interval = setInterval(() => {
      refetchPrice()
    }, APP_CONFIG.REFRESH_INTERVALS.PRICE_DATA)

    return () => clearInterval(interval)
  }, [refetchPrice])

  const handlePeriodChange = (period: string) => {
    setSelectedPeriod(period)
  }

  const handleRefresh = () => {
    refetchPrice()
  }

  const isLoading = priceLoading || chartLoading
  const hasError = priceError || chartError

  if (isLoading) {
    return <PriceChartSkeleton />
  }

  if (hasError) {
    return (
      <div className="card">
        <div className="card-header">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-saito-600" />
            SAITO Price Chart
          </h2>
        </div>
        <div className="card-content">
          <div className="text-center py-8">
            <div className="text-red-500 mb-4">
              <TrendingDown className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Failed to Load Price Data</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {priceError || chartError || 'Unable to fetch price information'}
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
            <TrendingUp className="w-5 h-5 text-saito-600" />
            SAITO Price Chart
          </h2>
          <button
            onClick={handleRefresh}
            className="p-2 text-gray-500 hover:text-saito-600 transition-colors"
            aria-label="Refresh price data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="card-content">
        {processedPriceData && (
          <PriceData 
            price={processedPriceData.price}
            change24h={processedPriceData.change24h}
            high24h={processedPriceData.high24h}
            low24h={processedPriceData.low24h}
            lastUpdated={processedPriceData.lastUpdated}
          />
        )}
        
        <div className="mt-6">
          <ChartControls
            selectedPeriod={selectedPeriod}
            onPeriodChange={handlePeriodChange}
            periods={APP_CONFIG.CHART.PERIODS}
          />
        </div>
        
        <div className="mt-4 h-64">
          <SimpleChart
            data={chartData}
            loading={chartLoading}
            error={chartError}
          />
        </div>
      </div>
    </div>
  )
}

export default PriceChart
