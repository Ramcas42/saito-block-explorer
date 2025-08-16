/**
 * API Configuration
 * Centralized configuration for all external API endpoints and settings
 */

// CoinGecko API Configuration
export const COINGECKO_CONFIG = {
  /** Base URL for CoinGecko API */
  BASE_URL: 'https://api.coingecko.com/api/v3',
  
  /** Rate limit: 50 calls per minute (free tier) */
  RATE_LIMIT: 50,
  
  /** Request timeout in milliseconds */
  TIMEOUT: 10000,
  
  /** Endpoints */
  ENDPOINTS: {
    /** Get current price and 24h change for multiple coins */
    SIMPLE_PRICE: '/simple/price',
    
    /** Get historical market data for charts */
    MARKET_CHART: '/coins/saito/market_chart',
    
    /** Get detailed coin information */
    COIN_DETAILS: '/coins/saito'
  }
} as const

// Saito Explorer API Configuration
export const SAITO_EXPLORER_CONFIG = {
  /** Base URL for Saito Explorer API */
  BASE_URL: 'https://saito.io/explorer',
  
  /** Request timeout in milliseconds */
  TIMEOUT: 15000,
  
  /** Number of blocks to fetch by default */
  DEFAULT_BLOCK_COUNT: 5,
  
  /** Maximum block height for sanity checks */
  MAX_BLOCK_HEIGHT: 50_000_000,
  
  /** Endpoints */
  ENDPOINTS: {
    /** Get latest block height */
    BLOCK_COUNT: '/api/getblockcount',
    
    /** Get block hash by height */
    BLOCK_HASH: '/api/getblockhash',
    
    /** Get block details by hash */
    BLOCK_DETAILS: '/api/getblock'
  }
} as const

// News API Configuration
export const NEWS_CONFIG = {
  /** CryptoPanic API Configuration */
  CRYPTOPANIC: {
    BASE_URL: 'https://cryptopanic.com/api/v1',
    API_KEY: import.meta.env.VITE_CRYPTOPANIC_API_KEY || '',
    TIMEOUT: 10000,
    ENDPOINTS: {
      /** Get news filtered by coin */
      NEWS_BY_COIN: '/posts/',
      /** Get trending news */
      TRENDING: '/posts/'
    }
  },
  
  /** NewsAPI Configuration */
  NEWSAPI: {
    BASE_URL: 'https://newsapi.org/v2',
    API_KEY: import.meta.env.VITE_NEWSAPI_KEY || '',
    TIMEOUT: 10000,
    ENDPOINTS: {
      /** Search for news articles */
      SEARCH: '/everything',
      /** Get top headlines */
      HEADLINES: '/top-headlines'
    }
  },
  
  /** RSS Feed Sources */
  RSS_FEEDS: [
    {
      name: 'Saito Blog',
      url: 'https://saito.io/blog/feed',
      category: 'official'
    },
    {
      name: 'Saito Medium',
      url: 'https://medium.com/feed/@saito',
      category: 'official'
    }
  ],
  
  /** Social Media Sources */
  SOCIAL_MEDIA: {
    TWITTER: {
      USERNAME: 'saitonetwork',
      API_KEY: import.meta.env.VITE_TWITTER_API_KEY || '',
      BASE_URL: 'https://api.twitter.com/2'
    },
    REDDIT: {
      SUBREDDITS: ['SaitoNetwork', 'cryptocurrency'],
      BASE_URL: 'https://www.reddit.com'
    }
  }
} as const

// Application Configuration
export const APP_CONFIG = {
  /** Auto-refresh intervals in milliseconds */
  REFRESH_INTERVALS: {
    /** Price data refresh interval */
    PRICE_DATA: 60000, // 1 minute
    
    /** Block data refresh interval */
    BLOCK_DATA: 30000, // 30 seconds
    
    /** Trending data refresh interval */
    TRENDING_DATA: 60000, // 1 minute
    
    /** Network statistics refresh interval */
    NETWORK_STATS: 60000, // 1 minute
    
    /** News data refresh interval */
    NEWS_DATA: 300000 // 5 minutes
  },
  
  /** Chart configuration */
  CHART: {
    /** Default chart period */
    DEFAULT_PERIOD: '1D',
    
    /** Available chart periods */
    PERIODS: ['1H', '1D', '1W', '1M', '1Y'] as const,
    
    /** Period to days mapping for API calls */
    PERIOD_DAYS_MAP: {
      '1H': 1,
      '1D': 1,
      '1W': 7,
      '1M': 30,
      '1Y': 365
    } as const
  },
  
  /** Trending tokens configuration */
  TRENDING_TOKENS: [
    { symbol: 'SAITO', name: 'Saito', coingeckoId: 'saito' },
    { symbol: 'SOL', name: 'Solana', coingeckoId: 'solana' },
    { symbol: 'BTC', name: 'Bitcoin', coingeckoId: 'bitcoin' },
    { symbol: 'ETH', name: 'Ethereum', coingeckoId: 'ethereum' },
    { symbol: 'ADA', name: 'Cardano', coingeckoId: 'cardano' }
  ] as const,
  
  /** News configuration */
  NEWS: {
    /** Maximum number of news items to display */
    MAX_ITEMS: 10,
    
    /** Keywords to search for Saito-related news */
    SEARCH_KEYWORDS: [
      'Saito',
      'Saito Network',
      'Saito blockchain',
      'SAITO token',
      'Saito Arcade'
    ],
    
    /** Categories to include */
    CATEGORIES: ['official', 'community', 'market', 'technical'] as const
  }
} as const

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK: {
    FETCH_FAILED: 'Failed to fetch data from server',
    TIMEOUT: 'Request timed out',
    RATE_LIMIT: 'Too many requests. Please try again later.'
  },
  API: {
    INVALID_RESPONSE: 'Invalid response from API',
    MISSING_DATA: 'Required data not found in response',
    PARSE_ERROR: 'Failed to parse API response'
  },
  BLOCKS: {
    HEIGHT_FETCH_FAILED: 'Failed to fetch block height',
    HASH_FETCH_FAILED: 'Failed to fetch block hash',
    DETAILS_FETCH_FAILED: 'Failed to fetch block details',
    INVALID_HEIGHT: 'Invalid block height received',
    HEIGHT_OUT_OF_RANGE: 'Block height out of expected range'
  },
  PRICE: {
    FETCH_FAILED: 'Failed to fetch price data',
    CHART_FETCH_FAILED: 'Failed to fetch chart data',
    TOKEN_NOT_FOUND: 'SAITO token data not found'
  }
} as const

// Development Configuration
export const DEV_CONFIG = {
  /** Enable development proxy */
  PROXY_ENABLED: import.meta.env.VITE_DEV_PROXY_ENABLED === 'true',
  
  /** Mock data fallback */
  MOCK_DATA_FALLBACK: true,
  
  /** Debug logging */
  DEBUG_LOGGING: import.meta.env.DEV
} as const

/**
 * Helper function to build CoinGecko API URL
 * @param endpoint - API endpoint path
 * @param params - Query parameters
 * @returns Complete API URL
 */
export function buildCoinGeckoUrl(endpoint: string, params?: Record<string, string | number>): string {
  const url = new URL(`${COINGECKO_CONFIG.BASE_URL}${endpoint}`)
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value))
    })
  }
  
  return url.toString()
}

/**
 * Helper function to build Saito Explorer API URL
 * @param endpoint - API endpoint path
 * @param params - Query parameters
 * @returns Complete API URL
 */
export function buildSaitoExplorerUrl(endpoint: string, params?: Record<string, string | number>): string {
  const url = new URL(`${SAITO_EXPLORER_CONFIG.BASE_URL}${endpoint}`)
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value))
    })
  }
  
  return url.toString()
}
