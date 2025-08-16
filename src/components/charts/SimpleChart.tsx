import { useState, useRef, useEffect } from 'react'

/**
 * Chart data point interface
 */
interface ChartDataPoint {
  /** Time label */
  time: string
  /** Price value */
  price: number
}

/**
 * Tooltip data interface
 */
interface TooltipData {
  time: string
  price: number
  x: number
  y: number
}

/**
 * Simple Chart Component
 * 
 * Renders an SVG-based line chart with interactive tooltips.
 * Displays price data over time with smooth animations and hover effects.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {ChartDataPoint[]} props.data - Chart data points
 * @param {boolean} props.loading - Whether the chart is loading
 * @returns {JSX.Element} SVG chart component
 */
function SimpleChart({ data, loading }: {
  data: ChartDataPoint[]
  loading: boolean
}) {
  const [tooltipData, setTooltipData] = useState<TooltipData | null>(null)
  const [chartWidth, setChartWidth] = useState(0)
  const chartRef = useRef<HTMLDivElement>(null)

  // Update chart width on resize
  useEffect(() => {
    const updateWidth = () => {
      if (chartRef.current) {
        setChartWidth(chartRef.current.offsetWidth)
      }
    }

    updateWidth()
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  if (loading || data.length === 0) {
    return (
      <div ref={chartRef} className="w-full h-64 bg-gray-50 dark:bg-saito-800/20 rounded-lg flex items-center justify-center">
        <div className="text-gray-500 dark:text-saito-400">
          {loading ? 'Loading chart...' : 'No data available'}
        </div>
      </div>
    )
  }

  // Calculate chart dimensions and scales
  const height = 200
  const padding = 20
  const chartAreaWidth = chartWidth - padding * 2
  const chartAreaHeight = height - padding * 2

  // Find price range
  const prices = data.map(d => d.price)
  const minPrice = Math.min(...prices)
  const maxPrice = Math.max(...prices)
  const priceRange = maxPrice - minPrice

  // Generate SVG path for the line
  const pathData = data.map((point, index) => {
    const x = padding + (index / (data.length - 1)) * chartAreaWidth
    const y = padding + ((maxPrice - point.price) / priceRange) * chartAreaHeight
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`
  }).join(' ')

  // Handle mouse move for tooltip
  const handleMouseMove = (event: React.MouseEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const mouseX = event.clientX - rect.left
    
    // Find closest data point
    const dataIndex = Math.round((mouseX - padding) / chartAreaWidth * (data.length - 1))
    const clampedIndex = Math.max(0, Math.min(dataIndex, data.length - 1))
    const dataPoint = data[clampedIndex]
    
    setTooltipData({
      time: dataPoint.time,
      price: dataPoint.price,
      x: mouseX,
      y: event.clientY - rect.top
    })
  }

  // Handle mouse leave to hide tooltip
  const handleMouseLeave = () => {
    setTooltipData(null)
  }

  return (
    <div ref={chartRef} className="relative w-full">
      <svg
        width="100%"
        height={height}
        className="w-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Chart background */}
        <rect
          width="100%"
          height="100%"
          fill="transparent"
          className="cursor-crosshair"
        />

        {/* Grid lines */}
        <g className="text-gray-300 dark:text-saito-600">
          {/* Horizontal grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
            const y = padding + ratio * chartAreaHeight
            return (
              <g key={`h-${index}`}>
                <line
                  x1={padding}
                  y1={y}
                  x2={chartWidth - padding}
                  y2={y}
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.3"
                />
                <text
                  x={padding - 5}
                  y={y + 4}
                  textAnchor="end"
                  className="text-xs fill-current"
                >
                  ${(maxPrice - ratio * priceRange).toFixed(6)}
                </text>
              </g>
            )
          })}
        </g>

        {/* Chart line */}
        <path
          d={pathData}
          fill="none"
          stroke="url(#chartGradient)"
          strokeWidth="2"
          className="transition-all duration-300"
        />

        {/* Gradient definition */}
        <defs>
          <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="1" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Data points */}
        {data.map((point, index) => {
          const x = padding + (index / (data.length - 1)) * chartAreaWidth
          const y = padding + ((maxPrice - point.price) / priceRange) * chartAreaHeight
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="2"
              fill="#8B5CF6"
              className="transition-all duration-200 hover:r-3"
            />
          )
        })}
      </svg>

      {/* Tooltip */}
      {tooltipData && (
        <div
          className="absolute z-10 bg-white dark:bg-saito-800 border border-gray-200 dark:border-saito-700 rounded-lg shadow-lg p-3 pointer-events-none"
          style={{
            left: Math.min(tooltipData.x + 10, chartWidth - 210),
            top: Math.max(tooltipData.y - 90, 10),
          }}
        >
          <div className="space-y-1">
            <div className="text-sm text-gray-600 dark:text-saito-400">
              {tooltipData.time}
            </div>
            <div className="text-lg font-semibold text-gray-900 dark:text-saito-100">
              ${tooltipData.price.toFixed(6)}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SimpleChart
