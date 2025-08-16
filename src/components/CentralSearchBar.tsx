import { useState, useRef, useEffect } from 'react'
import { Search, Hash, Wallet, ArrowRight, Loader2, AlertCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useBlockDetails, useBlockHash } from '../hooks/useApi'

/**
 * Search result interface
 */
interface SearchResult {
  type: 'block' | 'transaction' | 'address'
  id: string
  hash?: string
  title: string
  subtitle: string
  icon: React.ReactNode
}

/**
 * Central Search Bar Component
 * 
 * Main search interface for the Saito Block Explorer.
 * Allows users to search for blocks, transactions, and addresses.
 * Features auto-detection of search type and real-time validation.
 * 
 * @component
 * @returns {JSX.Element} Central search bar component
 */
function CentralSearchBar() {
  const [query, setQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [searchType, setSearchType] = useState<'block' | 'transaction' | 'address' | 'auto'>('auto')
  const [error, setError] = useState<string | null>(null)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  // Auto-detect search type based on input
  useEffect(() => {
    if (!query.trim()) {
      setSearchType('auto')
      setError(null)
      return
    }

    const trimmedQuery = query.trim()
    
    // Block hash detection (64 character hex)
    if (/^[a-fA-F0-9]{64}$/.test(trimmedQuery)) {
      setSearchType('block')
      setError(null)
      return
    }
    
    // Transaction hash detection (64 character hex, different pattern)
    if (/^[a-fA-F0-9]{64}$/.test(trimmedQuery) && trimmedQuery.startsWith('0x')) {
      setSearchType('transaction')
      setError(null)
      return
    }
    
    // Address detection (Saito addresses are typically longer)
    if (trimmedQuery.length > 30) {
      setSearchType('address')
      setError(null)
      return
    }
    
    // Block number detection
    if (/^\d+$/.test(trimmedQuery)) {
      setSearchType('block')
      setError(null)
      return
    }
    
    setSearchType('auto')
    setError('Invalid search format')
  }, [query])

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!query.trim()) return
    
    setIsSearching(true)
    setError(null)
    
    try {
      const trimmedQuery = query.trim()
      
      // Determine search type if auto
      let finalSearchType = searchType
      if (searchType === 'auto') {
        if (/^\d+$/.test(trimmedQuery)) {
          finalSearchType = 'block'
        } else if (/^[a-fA-F0-9]{64}$/.test(trimmedQuery)) {
          finalSearchType = 'block'
        } else if (trimmedQuery.length > 30) {
          finalSearchType = 'address'
        } else {
          throw new Error('Unable to determine search type')
        }
      }
      
      // Navigate based on search type
      switch (finalSearchType) {
        case 'block':
          if (/^\d+$/.test(trimmedQuery)) {
            // Block number - we need to get the hash first
            const hashResponse = await fetch(`/api/getblockhash?index=${trimmedQuery}`)
            if (!hashResponse.ok) {
              throw new Error('Block not found')
            }
            const hash = await hashResponse.text()
            navigate(`/block/${hash}`)
          } else {
            // Block hash
            navigate(`/block/${trimmedQuery}`)
          }
          break
          
        case 'transaction':
          navigate(`/tx/${trimmedQuery}`)
          break
          
        case 'address':
          navigate(`/address/${trimmedQuery}`)
          break
          
        default:
          throw new Error('Invalid search type')
      }
      
      setQuery('')
      setShowSuggestions(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed')
    } finally {
      setIsSearching(false)
    }
  }

  const getSearchIcon = () => {
    switch (searchType) {
      case 'block':
        return <Hash className="w-5 h-5 text-saito-600" />
      case 'transaction':
        return <Hash className="w-5 h-5 text-blue-600" />
      case 'address':
        return <Wallet className="w-5 h-5 text-green-600" />
      default:
        return <Search className="w-5 h-5 text-gray-400" />
    }
  }

  const getPlaceholder = () => {
    switch (searchType) {
      case 'block':
        return 'Search by block number or hash...'
      case 'transaction':
        return 'Search by transaction hash...'
      case 'address':
        return 'Search by address...'
      default:
        return 'Search blocks, transactions, or addresses...'
    }
  }

  const getSearchSuggestions = (): SearchResult[] => {
    if (!query.trim()) return []
    
    const suggestions: SearchResult[] = []
    
    // Add suggestions based on detected type
    if (searchType === 'block' || searchType === 'auto') {
      if (/^\d+$/.test(query.trim())) {
        suggestions.push({
          type: 'block',
          id: query.trim(),
          title: `Block #${query.trim()}`,
          subtitle: 'Search by block number',
          icon: <Hash className="w-4 h-4" />
        })
      } else if (/^[a-fA-F0-9]{64}$/.test(query.trim())) {
        suggestions.push({
          type: 'block',
          id: query.trim(),
          hash: query.trim(),
          title: 'Block Hash',
          subtitle: 'Search by block hash',
          icon: <Hash className="w-4 h-4" />
        })
      }
    }
    
    if (searchType === 'address' || searchType === 'auto') {
      if (query.trim().length > 30) {
        suggestions.push({
          type: 'address',
          id: query.trim(),
          title: 'Address',
          subtitle: 'Search by wallet address',
          icon: <Wallet className="w-4 h-4" />
        })
      }
    }
    
    return suggestions
  }

  return (
    <div className="relative max-w-2xl mx-auto" ref={searchRef}>
      <form onSubmit={handleSearch} className="relative">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            {isSearching ? (
              <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
            ) : (
              getSearchIcon()
            )}
          </div>
          
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setShowSuggestions(true)
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder={getPlaceholder()}
            className="w-full pl-12 pr-12 py-4 text-lg bg-white dark:bg-dark-800 border-2 border-gray-200 dark:border-dark-600 rounded-xl focus:border-saito-500 focus:ring-4 focus:ring-saito-500/20 transition-all duration-200 placeholder-gray-400 dark:placeholder-gray-500"
            disabled={isSearching}
          />
          
          <button
            type="submit"
            disabled={isSearching || !query.trim()}
            className="absolute inset-y-0 right-0 px-4 flex items-center bg-saito-600 hover:bg-saito-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white rounded-r-xl transition-colors duration-200"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </form>
      
      {/* Error Message */}
      {error && (
        <div className="mt-2 flex items-center gap-2 text-red-600 dark:text-red-400 text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}
      
      {/* Search Suggestions */}
      {showSuggestions && getSearchSuggestions().length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded-lg shadow-lg z-50">
          {getSearchSuggestions().map((suggestion) => (
            <button
              key={suggestion.id}
              onClick={() => {
                setQuery(suggestion.id)
                setShowSuggestions(false)
                handleSearch(new Event('submit') as any)
              }}
              className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors duration-150 flex items-center gap-3"
            >
              <div className="flex-shrink-0">
                {suggestion.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-900 dark:text-gray-100">
                  {suggestion.title}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {suggestion.subtitle}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </button>
          ))}
        </div>
      )}
      
      {/* Search Type Indicator */}
      {query.trim() && searchType !== 'auto' && (
        <div className="mt-2 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <span>Searching for:</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            searchType === 'block' ? 'bg-saito-100 text-saito-800 dark:bg-saito-900 dark:text-saito-300' :
            searchType === 'transaction' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' :
            'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
          }`}>
            {searchType}
          </span>
        </div>
      )}
    </div>
  )
}

export default CentralSearchBar
