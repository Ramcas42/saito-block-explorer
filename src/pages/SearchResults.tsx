import { useSearchParams, Link } from 'react-router-dom'
import { Search, ArrowLeft, Wallet, Hash, Blocks, TrendingUp, Copy, ExternalLink, Clock, DollarSign, Activity } from 'lucide-react'
import { useState } from 'react'

/**
 * Mock search result data
 */
const MOCK_SEARCH_RESULTS = {
  addresses: [
    {
      address: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
      balance: '1,234.567 SAITO',
      balanceUSD: '$5.43',
      txCount: 156,
      lastActivity: '2 hours ago',
      type: 'wallet'
    },
    {
      address: '0x8ba1f109551bD432803012645Hac136c772c3',
      balance: '89,432.123 SAITO',
      balanceUSD: '$393.50',
      txCount: 2,
      lastActivity: '1 day ago',
      type: 'contract'
    }
  ],
  blocks: [
    {
      hash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      height: 12345678,
      timestamp: '5 minutes ago',
      txCount: 23,
      creator: 'Saito Miner #1',
      status: 'confirmed'
    },
    {
      hash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
      height: 12345677,
      timestamp: '8 minutes ago',
      txCount: 15,
      creator: 'Saito Miner #2',
      status: 'confirmed'
    }
  ],
  transactions: [
    {
      hash: '0x567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234',
      type: 'transfer',
      amount: '100.000 SAITO',
      from: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
      to: '0x8ba1f109551bD432803012645Hac136c772c3',
      timestamp: '3 hours ago',
      status: 'confirmed',
      fee: '0.001 SAITO'
    },
    {
      hash: '0x90abcdef1234567890abcdef1234567890abcdef1234567890abcdef12345678',
      type: 'contract',
      amount: '0.000 SAITO',
      from: '0x8ba1f109551bD432803012645Hac136c772c3',
      to: 'Contract Interaction',
      timestamp: '1 day ago',
      status: 'confirmed',
      fee: '0.002 SAITO'
    }
  ],
  tokens: [
    {
      symbol: 'SAITO',
      name: 'Saito',
      price: '$0.004396',
      change24h: '+4.80%',
      marketCap: '$4.2M',
      volume24h: '$125K'
    }
  ]
}

/**
 * Search Results Component
 * 
 * Displays comprehensive search results for addresses, blocks, transactions, and tokens.
 * Shows relevant mock data based on the search query.
 * 
 * @component
 * @returns {JSX.Element} Search results page
 */
function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null)

  /**
   * Copies text to clipboard and shows feedback
   */
  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedAddress(type)
      setTimeout(() => setCopiedAddress(null), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  /**
   * Determines search type based on query format
   */
  const getSearchType = (q: string) => {
    if (q.length === 64 && /^[a-fA-F0-9]+$/.test(q)) {
      return 'hash'
    } else if (q.startsWith('0x') && q.length === 42) {
      return 'address'
    } else if (/^[A-Z]{2,10}$/.test(q.toUpperCase())) {
      return 'token'
    } else if (/^\d+$/.test(q)) {
      return 'block'
    }
    return 'general'
  }

  const searchType = getSearchType(query)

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
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gradient">Search Results</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Results for "{query}" ({searchType} search)
          </p>
        </div>
      </div>

      {/* Search Results */}
      <div className="space-y-6">
        {/* Addresses Section */}
        {searchType === 'address' || searchType === 'general' ? (
          <div className="card">
            <div className="card-header">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Wallet className="w-5 h-5 text-saito-600" />
                Addresses ({MOCK_SEARCH_RESULTS.addresses.length})
              </h2>
            </div>
            <div className="card-content">
              <div className="space-y-4">
                {MOCK_SEARCH_RESULTS.addresses.map((addr, index) => (
                  <div key={index} className="p-4 border border-gray-200 dark:border-saito-700/30 rounded-lg hover:bg-gray-50 dark:hover:bg-saito-800/20 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex items-center gap-2">
                            <Wallet className="w-4 h-4 text-saito-600" />
                            <span className="font-mono text-sm text-saito-600">
                              {addr.address.slice(0, 8)}...{addr.address.slice(-6)}
                            </span>
                            <button
                              onClick={() => copyToClipboard(addr.address, `addr-${index}`)}
                              className="p-1 text-gray-400 hover:text-saito-600 transition-colors"
                              title="Copy address"
                            >
                              {copiedAddress === `addr-${index}` ? (
                                <span className="text-green-500">✓</span>
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            addr.type === 'contract' 
                              ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                          }`}>
                            {addr.type}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">Balance</span>
                            <div className="font-semibold">{addr.balance}</div>
                            <div className="text-gray-500 dark:text-saito-400">{addr.balanceUSD}</div>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">Transactions</span>
                            <div className="font-semibold">{addr.txCount}</div>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">Last Activity</span>
                            <div className="font-semibold">{addr.lastActivity}</div>
                          </div>
                          <div className="flex items-end">
                            <Link
                              to={`/address/${addr.address}`}
                              className="px-3 py-1 bg-saito-600 text-white rounded hover:bg-saito-700 transition-colors text-sm"
                            >
                              View Details
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* Blocks Section */}
        {searchType === 'block' || searchType === 'hash' || searchType === 'general' ? (
          <div className="card">
            <div className="card-header">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Blocks className="w-5 h-5 text-saito-600" />
                Blocks ({MOCK_SEARCH_RESULTS.blocks.length})
              </h2>
            </div>
            <div className="card-content">
              <div className="space-y-4">
                {MOCK_SEARCH_RESULTS.blocks.map((block, index) => (
                  <div key={index} className="p-4 border border-gray-200 dark:border-saito-700/30 rounded-lg hover:bg-gray-50 dark:hover:bg-saito-800/20 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex items-center gap-2">
                            <Blocks className="w-4 h-4 text-saito-600" />
                            <span className="font-mono text-sm text-saito-600">
                              #{block.height.toLocaleString()}
                            </span>
                            <button
                              onClick={() => copyToClipboard(block.hash, `block-${index}`)}
                              className="p-1 text-gray-400 hover:text-saito-600 transition-colors"
                              title="Copy hash"
                            >
                              {copiedAddress === `block-${index}` ? (
                                <span className="text-green-500">✓</span>
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                          <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                            {block.status}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">Hash</span>
                            <div className="font-mono text-xs text-gray-600 dark:text-saito-300">
                              {block.hash.slice(0, 16)}...{block.hash.slice(-16)}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">Transactions</span>
                            <div className="font-semibold">{block.txCount}</div>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">Creator</span>
                            <div className="font-semibold">{block.creator}</div>
                          </div>
                          <div className="flex items-end">
                            <Link
                              to={`/block/${block.hash}`}
                              className="px-3 py-1 bg-saito-600 text-white rounded hover:bg-saito-700 transition-colors text-sm"
                            >
                              View Block
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* Transactions Section */}
        {searchType === 'hash' || searchType === 'general' ? (
          <div className="card">
            <div className="card-header">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Hash className="w-5 h-5 text-saito-600" />
                Transactions ({MOCK_SEARCH_RESULTS.transactions.length})
              </h2>
            </div>
            <div className="card-content">
              <div className="space-y-4">
                {MOCK_SEARCH_RESULTS.transactions.map((tx, index) => (
                  <div key={index} className="p-4 border border-gray-200 dark:border-saito-700/30 rounded-lg hover:bg-gray-50 dark:hover:bg-saito-800/20 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex items-center gap-2">
                            <Hash className="w-4 h-4 text-saito-600" />
                            <span className="font-mono text-sm text-saito-600">
                              {tx.hash.slice(0, 16)}...{tx.hash.slice(-16)}
                            </span>
                            <button
                              onClick={() => copyToClipboard(tx.hash, `tx-${index}`)}
                              className="p-1 text-gray-400 hover:text-saito-600 transition-colors"
                              title="Copy hash"
                            >
                              {copiedAddress === `tx-${index}` ? (
                                <span className="text-green-500">✓</span>
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            tx.type === 'transfer' 
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                              : 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                          }`}>
                            {tx.type}
                          </span>
                          <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                            {tx.status}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">Amount</span>
                            <div className="font-semibold">{tx.amount}</div>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">From</span>
                            <div className="font-mono text-xs text-gray-600 dark:text-saito-300">
                              {tx.from.slice(0, 8)}...{tx.from.slice(-6)}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">To</span>
                            <div className="font-mono text-xs text-gray-600 dark:text-saito-300">
                              {tx.to.length > 20 ? `${tx.to.slice(0, 8)}...${tx.to.slice(-6)}` : tx.to}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-saito-400">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {tx.timestamp}
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-3 h-3" />
                              Fee: {tx.fee}
                            </span>
                          </div>
                          <Link
                            to={`/tx/${tx.hash}`}
                            className="px-3 py-1 bg-saito-600 text-white rounded hover:bg-saito-700 transition-colors text-sm"
                          >
                            View Transaction
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* Tokens Section */}
        {searchType === 'token' || searchType === 'general' ? (
          <div className="card">
            <div className="card-header">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-saito-600" />
                Tokens ({MOCK_SEARCH_RESULTS.tokens.length})
              </h2>
            </div>
            <div className="card-content">
              <div className="space-y-4">
                {MOCK_SEARCH_RESULTS.tokens.map((token, index) => (
                  <div key={index} className="p-4 border border-gray-200 dark:border-saito-700/30 rounded-lg hover:bg-gray-50 dark:hover:bg-saito-800/20 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-saito-600 rounded-full flex items-center justify-center text-white font-bold">
                              {token.symbol.charAt(0)}
                            </div>
                            <span className="font-semibold">{token.symbol}</span>
                            <span className="text-gray-500 dark:text-saito-400">({token.name})</span>
                          </div>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            token.change24h.startsWith('+') 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                              : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                          }`}>
                            {token.change24h}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">Price</span>
                            <div className="font-semibold">{token.price}</div>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">24h Change</span>
                            <div className={`font-semibold ${
                              token.change24h.startsWith('+') ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {token.change24h}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">Market Cap</span>
                            <div className="font-semibold">{token.marketCap}</div>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-saito-400">24h Volume</span>
                            <div className="font-semibold">{token.volume24h}</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-saito-400">
                            <Activity className="w-3 h-3" />
                            Live price data from CoinGecko
                          </div>
                          <a
                            href={`https://www.coingecko.com/en/coins/${token.symbol.toLowerCase()}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1 bg-saito-600 text-white rounded hover:bg-saito-700 transition-colors text-sm flex items-center gap-1"
                          >
                            View on CoinGecko
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* No Results */}
        {searchType === 'general' && query && (
          <div className="card">
            <div className="card-content">
              <div className="text-center py-12 text-gray-600 dark:text-gray-400">
                <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No exact matches found</h3>
                <p>Try searching for a specific address, block hash, transaction hash, or token symbol.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchResults




