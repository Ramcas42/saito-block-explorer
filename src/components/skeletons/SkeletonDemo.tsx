import { HomePageSkeleton } from './index'

/**
 * Skeleton Demo Component
 * 
 * Demo component to showcase all skeleton loading states.
 * This is for testing and development purposes only.
 * 
 * @component
 * @returns {JSX.Element} Skeleton demo page
 */
function SkeletonDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-saito-50 to-purple-100 dark:from-saito-dark-950 dark:via-saito-900 dark:to-saito-800">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gradient mb-4">Skeleton Loading Demo</h1>
          <p className="text-gray-600 dark:text-saito-300">
            Showcasing all skeleton loading components
          </p>
        </div>
        
        <HomePageSkeleton />
      </div>
    </div>
  )
}

export default SkeletonDemo
