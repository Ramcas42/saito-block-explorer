import { APP_CONFIG } from '../../config/api'

/**
 * Chart period control button props
 */
interface ChartControlButtonProps {
  /** Period value (e.g., '1H', '1D') */
  period: string
  /** Whether this period is currently selected */
  isSelected: boolean
  /** Click handler for period selection */
  onClick: (period: string) => void
}

/**
 * Chart Controls Component
 * 
 * Renders the period selection buttons for the price chart.
 * Allows users to switch between different time periods (1H, 1D, 1W, 1M, 1Y).
 * 
 * @component
 * @param {Object} props - Component props
 * @param {string} props.selectedPeriod - Currently selected period
 * @param {(period: string) => void} props.onPeriodChange - Callback when period changes
 * @returns {JSX.Element} Chart period controls
 */
function ChartControls({ selectedPeriod, onPeriodChange }: {
  selectedPeriod: string
  onPeriodChange: (period: string) => void
}) {
  return (
    <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-saito-800/50 rounded-lg">
      {APP_CONFIG.CHART.PERIODS.map((period) => (
        <ChartControlButton
          key={period}
          period={period}
          isSelected={selectedPeriod === period}
          onClick={onPeriodChange}
        />
      ))}
    </div>
  )
}

/**
 * Individual chart control button
 * 
 * @component
 * @param {ChartControlButtonProps} props - Button props
 * @returns {JSX.Element} Period selection button
 */
function ChartControlButton({ period, isSelected, onClick }: ChartControlButtonProps) {
  return (
    <button
      onClick={() => onClick(period)}
      className={`
        px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200
        ${isSelected
          ? 'bg-white dark:bg-saito-700 text-saito-600 dark:text-saito-300 shadow-sm'
          : 'text-gray-600 dark:text-saito-400 hover:text-saito-600 dark:hover:text-saito-300 hover:bg-white/50 dark:hover:bg-saito-700/50'
        }
      `}
    >
      {period}
    </button>
  )
}

export default ChartControls
