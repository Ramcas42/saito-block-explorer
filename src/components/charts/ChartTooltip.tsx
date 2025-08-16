/**
 * Chart tooltip data interface
 */
interface ChartTooltipData {
  /** Time label for the data point */
  time: string
  /** Price value */
  price: number
  /** X position for tooltip placement */
  x: number
  /** Y position for tooltip placement */
  y: number
}

/**
 * Chart Tooltip Component
 * 
 * Displays a tooltip with price and time information when hovering over chart data points.
 * Positioned dynamically based on mouse position and chart boundaries.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {ChartTooltipData | null} props.tooltipData - Tooltip data to display
 * @param {number} props.chartWidth - Width of the chart container
 * @returns {JSX.Element | null} Chart tooltip or null if no data
 */
function ChartTooltip({ tooltipData, chartWidth }: {
  tooltipData: ChartTooltipData | null
  chartWidth: number
}) {
  if (!tooltipData) return null

  // Calculate tooltip position to keep it within chart bounds
  const tooltipWidth = 200
  const tooltipHeight = 80
  const padding = 10

  let x = tooltipData.x + 10 // Offset from cursor
  let y = tooltipData.y - tooltipHeight - 10 // Above cursor

  // Adjust horizontal position if tooltip would go off-screen
  if (x + tooltipWidth > chartWidth - padding) {
    x = tooltipData.x - tooltipWidth - 10
  }

  // Ensure tooltip doesn't go off the left edge
  if (x < padding) {
    x = padding
  }

  // Ensure tooltip doesn't go off the top edge
  if (y < padding) {
    y = tooltipData.y + 10
  }

  return (
    <div
      className="absolute z-10 bg-white dark:bg-saito-800 border border-gray-200 dark:border-saito-700 rounded-lg shadow-lg p-3 pointer-events-none"
      style={{
        left: x,
        top: y,
        width: tooltipWidth,
      }}
    >
      {/* Arrow pointing to data point */}
      <div className="absolute w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white dark:border-t-saito-800" 
           style={{ 
             left: tooltipData.x - x - 4, 
             top: tooltipData.y - y - 4 
           }} />
      
      <div className="space-y-1">
        <div className="text-sm text-gray-600 dark:text-saito-400">
          {tooltipData.time}
        </div>
        <div className="text-lg font-semibold text-gray-900 dark:text-saito-100">
          ${tooltipData.price.toFixed(6)}
        </div>
      </div>
    </div>
  )
}

export default ChartTooltip
