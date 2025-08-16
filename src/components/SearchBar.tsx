import { useState } from 'react'
import { Search } from 'lucide-react'

interface SearchBarProps {
  onSearch: (query: string, type: 'block' | 'address') => void
}

function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [searchType, setSearchType] = useState<'block' | 'address'>('block')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim(), searchType)
      setQuery('')
    }
  }

  const detectSearchType = (value: string) => {
    // Simple heuristic: if it looks like a hash (64 hex chars), assume block
    // Otherwise assume address
    if (value.length === 64 && /^[a-fA-F0-9]+$/.test(value)) {
      setSearchType('block')
    } else {
      setSearchType('address')
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)
    if (value.trim()) {
      detectSearchType(value.trim())
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="flex">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            placeholder="Search by block hash or wallet address..."
            className="input-field pl-10 pr-4 rounded-r-none"
          />
        </div>
        <select
          value={searchType}
          onChange={(e) => setSearchType(e.target.value as 'block' | 'address')}
          className="px-3 py-2 border border-l-0 border-gray-300 dark:border-dark-600 bg-white dark:bg-dark-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-saito-500 focus:border-transparent"
        >
          <option value="block">Block</option>
          <option value="address">Address</option>
        </select>
        <button
          type="submit"
          className="btn-primary rounded-l-none px-4"
        >
          Search
        </button>
      </div>
    </form>
  )
}

export default SearchBar
