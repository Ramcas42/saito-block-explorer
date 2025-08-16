import { Activity, Zap } from 'lucide-react'

function EpochInfo() {
  // Mock epoch data
  const epochData = {
    current: 531,
    progress: 78,
    timeRemaining: '4 hours',
    tps: 2847,
    validator: 'GmCGmjRZoah...',
    slotHeight: 359585679,
    totalValidators: 1847
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Activity className="w-5 h-5 text-saito-600" />
          Epoch {epochData.current}
        </h2>
      </div>
      <div className="card-content">
        <div className="space-y-4">
          {/* Progress Bar */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600 dark:text-saito-300">Progress</span>
              <span className="text-gray-900 dark:text-saito-100">{epochData.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-saito-800/30 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-saito-600 to-saito-700 h-2 rounded-full transition-all duration-300"
                style={{ width: `${epochData.progress}%` }}
              ></div>
            </div>
            <div className="text-xs text-gray-500 dark:text-saito-400 mt-1">
              ~{epochData.timeRemaining} remaining
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 dark:bg-saito-800/20 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-saito-600" />
                <span className="text-sm text-gray-600 dark:text-saito-300">True TPS</span>
              </div>
              <div className="text-lg font-semibold text-gray-900 dark:text-saito-100">
                {epochData.tps.toLocaleString()}
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-saito-800/20 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Activity className="w-4 h-4 text-saito-600" />
                <span className="text-sm text-gray-600 dark:text-saito-300">Slot Height</span>
              </div>
              <div className="text-lg font-semibold text-gray-900 dark:text-saito-100">
                {epochData.slotHeight.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Loading indicator */}
          <div className="text-center py-4">
            <div className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-saito-300">
              <div className="w-4 h-4 border-2 border-saito-600 border-t-transparent rounded-full animate-spin"></div>
              Loading data...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EpochInfo
