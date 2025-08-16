import { Skeleton } from './SkeletonComponents'

/**
 * Block Page Skeleton Component
 * 
 * Skeleton for the block details page.
 * 
 * @component
 * @returns {JSX.Element} Block page skeleton
 */
function BlockPageSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Skeleton width="w-10" height="h-10" rounded={true} />
        <div>
          <Skeleton width="w-48" height="h-8" />
          <Skeleton width="w-32" height="h-5" className="mt-1" />
        </div>
      </div>

      {/* Block Information Card */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center gap-2">
            <Skeleton width="w-5" height="h-5" rounded={true} />
            <Skeleton width="w-32" height="h-6" />
          </div>
        </div>
        <div className="card-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index}>
                  <Skeleton width="w-24" height="h-4" className="mb-2" />
                  <Skeleton width="w-full" height="h-12" />
                </div>
              ))}
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index}>
                    <Skeleton width="w-20" height="h-4" className="mb-2" />
                    <Skeleton width="w-full" height="h-8" />
                  </div>
                ))}
              </div>
              {Array.from({ length: 2 }).map((_, index) => (
                <div key={index}>
                  <Skeleton width="w-24" height="h-4" className="mb-2" />
                  <Skeleton width="w-full" height="h-12" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Transactions Card */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center gap-2">
            <Skeleton width="w-5" height="h-5" rounded={true} />
            <Skeleton width="w-32" height="h-6" />
          </div>
        </div>
        <div className="card-content">
          <div className="text-center py-12">
            <Skeleton width="w-64" height="h-4" className="mx-auto" />
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Transaction Page Skeleton Component
 * 
 * Skeleton for the transaction details page.
 * 
 * @component
 * @returns {JSX.Element} Transaction page skeleton
 */
function TransactionPageSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Skeleton width="w-10" height="h-10" rounded={true} />
        <div>
          <Skeleton width="w-48" height="h-8" />
          <Skeleton width="w-32" height="h-5" className="mt-1" />
        </div>
      </div>

      {/* Transaction Information Card */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center gap-2">
            <Skeleton width="w-5" height="h-5" rounded={true} />
            <Skeleton width="w-32" height="h-6" />
          </div>
        </div>
        <div className="card-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index}>
                  <Skeleton width="w-24" height="h-4" className="mb-2" />
                  <Skeleton width="w-full" height="h-12" />
                </div>
              ))}
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index}>
                    <Skeleton width="w-20" height="h-4" className="mb-2" />
                    <Skeleton width="w-full" height="h-8" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Address Page Skeleton Component
 * 
 * Skeleton for the address details page.
 * 
 * @component
 * @returns {JSX.Element} Address page skeleton
 */
function AddressPageSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Skeleton width="w-10" height="h-10" rounded={true} />
        <div>
          <Skeleton width="w-48" height="h-8" />
          <Skeleton width="w-32" height="h-5" className="mt-1" />
        </div>
      </div>

      {/* Address Information Card */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center gap-2">
            <Skeleton width="w-5" height="h-5" rounded={true} />
            <Skeleton width="w-32" height="h-6" />
          </div>
        </div>
        <div className="card-content">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="text-center">
                <Skeleton width="w-16" height="h-4" className="mx-auto mb-2" />
                <Skeleton width="w-24" height="h-8" className="mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transaction History Card */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center gap-2">
            <Skeleton width="w-5" height="h-5" rounded={true} />
            <Skeleton width="w-32" height="h-6" />
          </div>
        </div>
        <div className="card-content">
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-saito-700/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <Skeleton width="w-8" height="h-8" rounded={true} />
                  <div>
                    <Skeleton width="w-32" height="h-4" />
                    <Skeleton width="w-24" height="h-3" className="mt-1" />
                  </div>
                </div>
                <div className="text-right">
                  <Skeleton width="w-20" height="h-4" />
                  <Skeleton width="w-16" height="h-3" className="mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Search Results Page Skeleton Component
 * 
 * Skeleton for the search results page.
 * 
 * @component
 * @returns {JSX.Element} Search results page skeleton
 */
function SearchResultsPageSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Skeleton width="w-10" height="h-10" rounded={true} />
        <div>
          <Skeleton width="w-48" height="h-8" />
          <Skeleton width="w-32" height="h-5" className="mt-1" />
        </div>
      </div>

      {/* Search Results */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center gap-2">
            <Skeleton width="w-5" height="h-5" rounded={true} />
            <Skeleton width="w-32" height="h-6" />
          </div>
        </div>
        <div className="card-content">
          <div className="space-y-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-saito-700/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <Skeleton width="w-8" height="h-8" rounded={true} />
                  <div>
                    <Skeleton width="w-32" height="h-4" />
                    <Skeleton width="w-24" height="h-3" className="mt-1" />
                  </div>
                </div>
                <div className="text-right">
                  <Skeleton width="w-20" height="h-4" />
                  <Skeleton width="w-16" height="h-3" className="mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export {
  BlockPageSkeleton,
  TransactionPageSkeleton,
  AddressPageSkeleton,
  SearchResultsPageSkeleton
}
