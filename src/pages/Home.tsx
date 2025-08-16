
import CentralSearchBar from '../components/CentralSearchBar'
import PriceChart from '../components/PriceChart'
import LatestBlocks from '../components/LatestBlocks'
import TrendingSection from '../components/TrendingSection'
import NetworkStatsSummary from '../components/NetworkStatsSummary'

/**
 * Home Page Component
 * 
 * Main dashboard page that displays:
 * - Central search bar for block/transaction/address lookup
 * - SAITO price chart with interactive controls
 * - Latest blocks from the Saito network
 * - Trending cryptocurrency tokens
 * - Network statistics summary
 * 
 * @component
 * @returns {JSX.Element} Home page with dashboard layout
 */
function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      {/* Hero Section with Central Search */}
      <section className="text-center py-8" aria-labelledby="hero-title">
        <h1 
          id="hero-title"
          className="text-3xl font-bold mb-8 bg-gradient-to-r from-saito-600 via-saito-500 to-saito-purple-600 bg-clip-text text-transparent"
        >
          Saito FM
        </h1>
        <p className="text-gray-600 dark:text-saito-200 mb-8">
          A Friendly Saito explorer.
        </p>
        <CentralSearchBar />
      </section>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8" aria-label="Dashboard content">
        {/* Left Column - Trending Tokens */}
        <div className="flex flex-col">
          <TrendingSection />
        </div>

        {/* Middle Column - Price Chart */}
        <div className="flex flex-col">
          <PriceChart />
        </div>

        {/* Right Column - Latest Blocks */}
        <div className="flex flex-col">
          <LatestBlocks />
        </div>
      </section>

      {/* Network Overview Section */}
      <section aria-labelledby="network-stats-title">
        <NetworkStatsSummary />
      </section>
    </div>
  )
}

export default Home
