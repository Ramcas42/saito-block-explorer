import { useState, useEffect } from 'react'
import { ExternalLink, Newspaper, Twitter, MessageCircle, Calendar, RefreshCw } from 'lucide-react'
import { APP_CONFIG, NEWS_CONFIG } from '../config/api'

/**
 * News item interface
 */
interface NewsItem {
  id: string
  title: string
  description: string
  url: string
  source: string
  category: 'official' | 'community' | 'market' | 'technical'
  publishedAt: string
  sentiment?: 'positive' | 'negative' | 'neutral'
  imageUrl?: string
}

/**
 * Mock news data for development and fallback
 */
const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Saito Network Announces Major Protocol Upgrade',
    description: 'The Saito team has released a comprehensive update to the network protocol, introducing new features and performance improvements.',
    url: 'https://saito.io/blog/protocol-upgrade',
    source: 'Saito Blog',
    category: 'official',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    sentiment: 'positive'
  },
  {
    id: '2',
    title: 'Saito Arcade Sees Record User Growth',
    description: 'The Saito Arcade platform has experienced unprecedented growth with over 10,000 new users joining in the past month.',
    url: 'https://saito.io/arcade',
    source: 'Saito Blog',
    category: 'official',
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
    sentiment: 'positive'
  },
  {
    id: '3',
    title: 'SAITO Token Listed on Major Exchange',
    description: 'SAITO token has been successfully listed on a major cryptocurrency exchange, providing increased liquidity and accessibility.',
    url: '#',
    source: 'Crypto News',
    category: 'market',
    publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
    sentiment: 'positive'
  },
  {
    id: '4',
    title: 'Community Developer Releases Saito Integration Tool',
    description: 'A community developer has created a new tool that simplifies integration with the Saito blockchain for developers.',
    url: '#',
    source: 'GitHub',
    category: 'technical',
    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    sentiment: 'positive'
  },
  {
    id: '5',
    title: 'Saito Network Partners with Gaming Platform',
    description: 'Saito Network has announced a strategic partnership with a leading gaming platform to integrate blockchain technology.',
    url: '#',
    source: 'Press Release',
    category: 'official',
    publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    sentiment: 'positive'
  }
]

/**
 * News Section Component
 * 
 * Displays Saito-related news from multiple sources including:
 * - Official Saito blog and announcements
 * - Crypto news aggregators
 * - Social media mentions
 * - Community updates
 * 
 * Features:
 * - Real-time news aggregation
 * - Category filtering
 * - Sentiment analysis
 * - Source attribution
 * - Auto-refresh every 5 minutes
 * - Fallback to mock data
 * 
 * @component
 * @returns {JSX.Element} News section component
 */
function NewsSection() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>(MOCK_NEWS)
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [usingMockData, setUsingMockData] = useState(false)

  /**
   * Formats relative time (e.g., "2 hours ago")
   */
  const formatRelativeTime = (dateString: string): string => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (diffInSeconds < 60) return 'Just now'
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`
    return date.toLocaleDateString()
  }

  /**
   * Gets source icon based on source name
   */
  const getSourceIcon = (source: string) => {
    const sourceLower = source.toLowerCase()
    if (sourceLower.includes('twitter') || sourceLower.includes('x')) return <Twitter className="w-4 h-4" />
    if (sourceLower.includes('reddit')) return <MessageCircle className="w-4 h-4" />
    if (sourceLower.includes('blog') || sourceLower.includes('medium')) return <Newspaper className="w-4 h-4" />
    return <Newspaper className="w-4 h-4" />
  }

  /**
   * Gets category color and label
   */
  const getCategoryInfo = (category: string) => {
    switch (category) {
      case 'official':
        return { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300', label: 'Official' }
      case 'community':
        return { color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300', label: 'Community' }
      case 'market':
        return { color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300', label: 'Market' }
      case 'technical':
        return { color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300', label: 'Technical' }
      default:
        return { color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300', label: 'Other' }
    }
  }

  /**
   * Fetches news from multiple sources
   */
  const fetchNews = async () => {
    try {
      setLoading(true)


      // Try to fetch from CryptoPanic API first
      if (NEWS_CONFIG.CRYPTOPANIC.API_KEY) {
        const cryptoPanicUrl = `${NEWS_CONFIG.CRYPTOPANIC.BASE_URL}${NEWS_CONFIG.CRYPTOPANIC.ENDPOINTS.NEWS_BY_COIN}?auth_token=${NEWS_CONFIG.CRYPTOPANIC.API_KEY}&currencies=SAITO&filter=important`
        
        const response = await fetch(cryptoPanicUrl, {
          method: 'GET',
          headers: { 'Accept': 'application/json' }
        })

        if (response.ok) {
          const data = await response.json()
          if (data.results && data.results.length > 0) {
            const formattedNews = data.results.slice(0, APP_CONFIG.NEWS.MAX_ITEMS).map((item: any) => ({
              id: item.id.toString(),
              title: item.title,
              description: item.metadata?.description || item.title,
              url: item.url,
              source: item.source?.title || 'CryptoPanic',
              category: 'market' as const,
              publishedAt: item.published_at,
              sentiment: item.votes?.positive > item.votes?.negative ? 'positive' : 'negative'
            }))
            
            setNewsItems(formattedNews)
            setUsingMockData(false)
            return
          }
        }
      }

      // Try NewsAPI as fallback
      if (NEWS_CONFIG.NEWSAPI.API_KEY) {
        const searchQuery = APP_CONFIG.NEWS.SEARCH_KEYWORDS.join(' OR ')
        const newsApiUrl = `${NEWS_CONFIG.NEWSAPI.BASE_URL}${NEWS_CONFIG.NEWSAPI.ENDPOINTS.SEARCH}?q=${encodeURIComponent(searchQuery)}&apiKey=${NEWS_CONFIG.NEWSAPI.API_KEY}&language=en&sortBy=publishedAt&pageSize=${APP_CONFIG.NEWS.MAX_ITEMS}`
        
        const response = await fetch(newsApiUrl)
        
        if (response.ok) {
          const data = await response.json()
          if (data.articles && data.articles.length > 0) {
            const formattedNews = data.articles.map((article: any, index: number) => ({
              id: `newsapi-${index}`,
              title: article.title,
              description: article.description || article.title,
              url: article.url,
              source: article.source?.name || 'NewsAPI',
              category: 'market' as const,
              publishedAt: article.publishedAt,
              imageUrl: article.urlToImage
            }))
            
            setNewsItems(formattedNews)
            setUsingMockData(false)
            return
          }
        }
      }

      // Fallback to mock data
      setNewsItems(MOCK_NEWS)
      setUsingMockData(true)
      
    } catch (err) {
      console.error('Failed to fetch news:', err)
      
      setNewsItems(MOCK_NEWS)
      setUsingMockData(true)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  /**
   * Handles manual refresh
   */
  const handleRefresh = () => {
    setRefreshing(true)
    fetchNews()
  }

  // Set up auto-refresh
  useEffect(() => {
    fetchNews()
    
    const interval = setInterval(fetchNews, APP_CONFIG.REFRESH_INTERVALS.NEWS_DATA)
    
    return () => clearInterval(interval)
  }, [])

  // Filter news by category
  const filteredNews = selectedCategory === 'all' 
    ? newsItems 
    : newsItems.filter(item => item.category === selectedCategory)

  return (
    <div className="card">
      <div className="card-header">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-saito-600" />
            <h2 className="text-lg font-semibold">Saito News</h2>
            {usingMockData && (
              <div className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-saito-100/50 dark:bg-saito-800/30 text-saito-600 dark:text-saito-400 border border-saito-200/50 dark:border-saito-700/20 rounded-md">
                <div className="w-1 h-1 bg-saito-500 rounded-full"></div>
                <span>Demo</span>
              </div>
            )}
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="p-1 text-gray-400 hover:text-saito-600 transition-colors disabled:opacity-50"
            title="Refresh news"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <div className="card-content p-0">
        {/* Category Filter */}
        <div className="px-6 pb-4">
          <div className="flex flex-wrap gap-2">
            {['all', ...APP_CONFIG.NEWS.CATEGORIES].map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1 text-xs rounded-full transition-colors ${
                  selectedCategory === category
                    ? 'bg-saito-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-saito-800 dark:text-saito-300 dark:hover:bg-saito-700'
                }`}
              >
                {category === 'all' ? 'All' : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* News List */}
        <div className="space-y-0">
          {loading && !refreshing ? (
            <div className="p-6 text-center">
              <div className="w-8 h-8 border-2 border-saito-600 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
              <p className="text-sm text-gray-600 dark:text-saito-300">Loading news...</p>
            </div>
          ) : filteredNews.length === 0 ? (
            <div className="p-6 text-center">
              <Newspaper className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-saito-300">No news available</p>
            </div>
          ) : (
                         filteredNews.map((item) => {
              const categoryInfo = getCategoryInfo(item.category)
              return (
                <div
                  key={item.id}
                  className="p-4 border-b border-gray-100 dark:border-saito-700/30 last:border-b-0 hover:bg-gray-50 dark:hover:bg-saito-800/20 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {getSourceIcon(item.source)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-sm font-medium text-gray-900 dark:text-saito-100 line-clamp-2">
                          {item.title}
                        </h3>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-shrink-0 p-1 text-gray-400 hover:text-saito-600 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      
                      <p className="text-xs text-gray-600 dark:text-saito-300 mb-3 line-clamp-2">
                        {item.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 text-xs rounded-full ${categoryInfo.color}`}>
                            {categoryInfo.label}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-saito-400">
                            {item.source}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-saito-400">
                          <Calendar className="w-3 h-3" />
                          {formatRelativeTime(item.publishedAt)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-saito-700/30">
          <div className="text-center">
            <a
              href="https://saito.io/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-saito-600 hover:text-saito-700 transition-colors"
            >
              View all news →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewsSection
