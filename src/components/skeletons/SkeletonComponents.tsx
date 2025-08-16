import { clsx } from 'clsx'

/**
 * Base Skeleton Component
 * 
 * Provides the foundation for all skeleton loading states with
 * shimmer animation and customizable styling.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.width - Width of the skeleton (e.g., 'w-20', 'w-full')
 * @param {string} props.height - Height of the skeleton (e.g., 'h-4', 'h-20')
 * @param {boolean} props.rounded - Whether to apply rounded corners
 * @returns {JSX.Element} Skeleton element
 */
function Skeleton({ 
  className = '', 
  width = 'w-full', 
  height = 'h-4', 
  rounded = true 
}: {
  className?: string
  width?: string
  height?: string
  rounded?: boolean
}) {
  return (
    <div
      className={clsx(
        'bg-gray-200 dark:bg-saito-800 skeleton-shimmer',
        width,
        height,
        rounded && 'rounded',
        className
      )}
    />
  )
}

/**
 * Card Skeleton Component
 * 
 * Skeleton for card-like components with header and content areas.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {boolean} props.showHeader - Whether to show header skeleton
 * @param {number} props.contentLines - Number of content lines to show
 * @returns {JSX.Element} Card skeleton
 */
function CardSkeleton({ 
  showHeader = true, 
  contentLines = 3 
}: {
  showHeader?: boolean
  contentLines?: number
}) {
  return (
    <div className="card animate-pulse">
      {showHeader && (
        <div className="card-header">
          <div className="flex items-center justify-between">
            <Skeleton width="w-32" height="h-6" />
            <Skeleton width="w-16" height="h-4" />
          </div>
        </div>
      )}
      <div className="card-content">
        <div className="space-y-3">
          {Array.from({ length: contentLines }).map((_, index) => (
            <Skeleton key={index} height="h-4" />
          ))}
        </div>
      </div>
    </div>
  )
}

/**
 * Stats Card Skeleton Component
 * 
 * Skeleton for statistics cards with icon, title, and value areas.
 * 
 * @component
 * @returns {JSX.Element} Stats card skeleton
 */
function StatsCardSkeleton() {
  return (
    <div className="card hover:shadow-xl transition-all duration-300">
      <div className="card-content">
        <div className="flex items-center justify-between mb-4">
          <Skeleton width="w-10" height="h-10" rounded={true} />
          <Skeleton width="w-4" height="h-4" rounded={true} />
        </div>
        <div className="space-y-2">
          <Skeleton width="w-20" height="h-4" />
          <Skeleton width="w-24" height="h-8" />
          <Skeleton width="w-16" height="h-3" />
        </div>
      </div>
    </div>
  )
}

/**
 * Network Stats Grid Skeleton Component
 * 
 * Skeleton for the network statistics grid layout.
 * 
 * @component
 * @returns {JSX.Element} Network stats grid skeleton
 */
function NetworkStatsGridSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header Skeleton */}
      <div className="flex items-center justify-between">
        <div>
          <Skeleton width="w-64" height="h-8" />
          <Skeleton width="w-96" height="h-4" className="mt-2" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton width="w-20" height="h-6" />
          <Skeleton width="w-24" height="h-6" />
        </div>
      </div>

      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <StatsCardSkeleton key={index} />
        ))}
      </div>
    </div>
  )
}

/**
 * Price Chart Skeleton Component
 * 
 * Skeleton for the price chart with controls and chart area.
 * 
 * @component
 * @returns {JSX.Element} Price chart skeleton
 */
function PriceChartSkeleton() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton width="w-24" height="h-6" />
            <Skeleton width="w-4" height="h-4" rounded={true} />
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <Skeleton width="w-20" height="h-6" />
              <Skeleton width="w-16" height="h-4" className="mt-1" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="card-content">
        {/* Chart Controls Skeleton */}
        <div className="flex justify-center mb-4">
          <div className="flex gap-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} width="w-12" height="h-8" />
            ))}
          </div>
        </div>
        
        {/* Chart Area Skeleton */}
        <div className="relative">
          <div className="h-48 bg-gradient-to-r from-saito-100 to-saito-purple-100 dark:from-saito-900/20 dark:to-saito-purple-900/20 rounded-lg border border-saito-200 dark:border-saito-600/30 flex items-center justify-center">
            <div className="text-center">
              <Skeleton width="w-8" height="h-8" rounded={true} className="mx-auto mb-2" />
              <Skeleton width="w-32" height="h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Trending Section Skeleton Component
 * 
 * Skeleton for the trending tokens section.
 * 
 * @component
 * @returns {JSX.Element} Trending section skeleton
 */
function TrendingSectionSkeleton() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="flex items-center gap-2">
          <Skeleton width="w-5" height="h-5" rounded={true} />
          <Skeleton width="w-20" height="h-6" />
          <Skeleton width="w-4" height="h-4" rounded={true} />
        </div>
      </div>
      <div className="card-content p-0">
        <div className="space-y-0">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-saito-700/30 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <Skeleton width="w-8" height="h-8" rounded={true} />
                <div>
                  <Skeleton width="w-12" height="h-4" />
                  <Skeleton width="w-16" height="h-3" className="mt-1" />
                </div>
              </div>
              <div className="text-right">
                <Skeleton width="w-16" height="h-4" />
                <Skeleton width="w-12" height="h-3" className="mt-1" />
              </div>
            </div>
          ))}
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-saito-700/30">
          <div className="text-center">
            <Skeleton width="w-40" height="h-4" className="mx-auto" />
            <div className="mt-3 h-8 flex items-center justify-center">
              <Skeleton width="w-2" height="h-2" rounded={true} className="mr-2" />
              <Skeleton width="w-16" height="h-3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Latest Blocks Skeleton Component
 * 
 * Skeleton for the latest blocks section.
 * 
 * @component
 * @returns {JSX.Element} Latest blocks skeleton
 */
function LatestBlocksSkeleton() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton width="w-2" height="h-2" rounded={true} />
            <Skeleton width="w-28" height="h-6" />
            <Skeleton width="w-12" height="h-5" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton width="w-4" height="h-4" rounded={true} />
            <Skeleton width="w-24" height="h-4" />
          </div>
        </div>
      </div>
      <div className="card-content p-0">
        <div className="space-y-0">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-saito-800/20 transition-colors border-b border-gray-100 dark:border-saito-700/30 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-center">
                  <Skeleton width="w-2" height="h-2" rounded={true} />
                  <div className="w-px h-8 bg-gray-200 dark:bg-saito-700/30 mt-1"></div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <Skeleton width="w-16" height="h-4" />
                    <Skeleton width="w-16" height="h-5" />
                  </div>
                  <Skeleton width="w-32" height="h-4" className="mt-1" />
                  <div className="flex items-center gap-4 mt-1">
                    <Skeleton width="w-20" height="h-3" />
                    <Skeleton width="w-12" height="h-3" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Skeleton width="w-4" height="h-4" rounded={true} />
              </div>
            </div>
          ))}
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-saito-700/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Skeleton width="w-1" height="h-1" rounded={true} />
              <Skeleton width="w-16" height="h-3" />
            </div>
            <Skeleton width="w-32" height="h-4" />
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Network Stats Summary Skeleton Component
 * 
 * Skeleton for the network stats summary on the home page.
 * 
 * @component
 * @returns {JSX.Element} Network stats summary skeleton
 */
function NetworkStatsSummarySkeleton() {
  return (
    <div className="card hover:shadow-xl transition-all duration-300">
      <div className="card-content">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Skeleton width="w-32" height="h-6" />
            <Skeleton width="w-12" height="h-5" />
          </div>
          <div className="flex items-center gap-1">
            <Skeleton width="w-16" height="h-4" />
            <Skeleton width="w-4" height="h-4" rounded={true} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="text-center">
              <Skeleton width="w-10" height="h-10" rounded={true} className="mx-auto mb-2" />
              <Skeleton width="w-20" height="h-4" className="mx-auto mb-1" />
              <Skeleton width="w-24" height="h-6" className="mx-auto" />
            </div>
          ))}
        </div>

        {/* Price Change Indicator */}
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-saito-700/30">
          <div className="flex items-center justify-between">
            <Skeleton width="w-32" height="h-4" />
            <div className="flex items-center gap-1">
              <Skeleton width="w-3" height="h-3" rounded={true} />
              <Skeleton width="w-12" height="h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Search Bar Skeleton Component
 * 
 * Skeleton for the central search bar.
 * 
 * @component
 * @returns {JSX.Element} Search bar skeleton
 */
function SearchBarSkeleton() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="relative">
        <Skeleton width="w-5" height="h-5" rounded={true} className="absolute left-4 top-1/2 transform -translate-y-1/2" />
        <Skeleton width="w-full" height="h-14" rounded={true} />
        <Skeleton width="w-10" height="h-10" rounded={true} className="absolute right-2 top-1/2 transform -translate-y-1/2" />
      </div>
    </div>
  )
}

/**
 * News Section Skeleton Component
 * 
 * Skeleton for the news section.
 * 
 * @component
 * @returns {JSX.Element} News section skeleton
 */
function NewsSectionSkeleton() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton width="w-5" height="h-5" rounded={true} />
            <Skeleton width="w-24" height="h-6" />
          </div>
          <Skeleton width="w-4" height="h-4" rounded={true} />
        </div>
      </div>
      <div className="card-content p-0">
        {/* Category Filter Skeleton */}
        <div className="px-6 pb-4">
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} width="w-16" height="h-6" rounded={true} />
            ))}
          </div>
        </div>
        
        {/* News Items Skeleton */}
        <div className="space-y-0">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="p-4 border-b border-gray-100 dark:border-saito-700/30 last:border-b-0"
            >
              <div className="flex items-start gap-3">
                <Skeleton width="w-4" height="h-4" rounded={true} className="mt-1" />
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <Skeleton width="w-3/4" height="h-4" />
                    <Skeleton width="w-3" height="h-3" rounded={true} />
                  </div>
                  <Skeleton width="w-full" height="h-3" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Skeleton width="w-12" height="h-5" rounded={true} />
                      <Skeleton width="w-16" height="h-3" />
                    </div>
                    <div className="flex items-center gap-1">
                      <Skeleton width="w-3" height="h-3" rounded={true} />
                      <Skeleton width="w-12" height="h-3" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Footer Skeleton */}
        <div className="p-4 border-t border-gray-100 dark:border-saito-700/30">
          <div className="text-center">
            <Skeleton width="w-24" height="h-4" className="mx-auto" />
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Home Page Skeleton Component
 * 
 * Complete skeleton for the home page.
 * 
 * @component
 * @returns {JSX.Element} Home page skeleton
 */
function HomePageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Central Search */}
      <div className="text-center py-8">
        <Skeleton width="w-48" height="h-10" className="mx-auto mb-8" />
        <Skeleton width="w-64" height="h-5" className="mx-auto mb-8" />
        <SearchBarSkeleton />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Trending */}
        <div className="flex flex-col">
          <TrendingSectionSkeleton />
        </div>

        {/* Middle Column - Price Chart */}
        <div className="flex flex-col">
          <PriceChartSkeleton />
        </div>

        {/* Right Column - Latest Blocks */}
        <div className="flex flex-col">
          <LatestBlocksSkeleton />
        </div>
      </div>

      {/* Network Overview */}
      <NetworkStatsSummarySkeleton />
    </div>
  )
}

export {
  Skeleton,
  CardSkeleton,
  StatsCardSkeleton,
  NetworkStatsGridSkeleton,
  PriceChartSkeleton,
  TrendingSectionSkeleton,
  LatestBlocksSkeleton,
  NetworkStatsSummarySkeleton,
  SearchBarSkeleton,
  NewsSectionSkeleton,
  HomePageSkeleton
}
