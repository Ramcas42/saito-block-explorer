import { ArrowLeft, Newspaper, Filter, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import NewsSection from '../components/NewsSection'

/**
 * News Page Component
 * 
 * Dedicated page for displaying comprehensive Saito-related news.
 * Features a full-width layout optimized for viewing detailed news content.
 * 
 * @component
 * @returns {JSX.Element} News page
 */
function News() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          to="/"
          className="p-2 bg-gray-100 dark:bg-dark-800 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-saito-600 to-saito-700 rounded-lg shadow-lg">
            <Newspaper className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gradient">Saito News</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Latest updates, announcements, and community news
            </p>
          </div>
        </div>
      </div>

      {/* News Sources Info */}
      <div className="card">
        <div className="card-content">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Newspaper className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-saito-100">Official Blog</h3>
              <p className="text-sm text-gray-600 dark:text-saito-300">Direct from Saito team</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Search className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-saito-100">Crypto News</h3>
              <p className="text-sm text-gray-600 dark:text-saito-300">Market & industry updates</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Filter className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-saito-100">Community</h3>
              <p className="text-sm text-gray-600 dark:text-saito-300">Developer & user updates</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Newspaper className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-saito-100">Technical</h3>
              <p className="text-sm text-gray-600 dark:text-saito-300">Protocol & development</p>
            </div>
          </div>
        </div>
      </div>

      {/* News Section */}
      <NewsSection />
    </div>
  )
}

export default News
