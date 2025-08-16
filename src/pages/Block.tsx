import { useParams } from 'react-router-dom'
import { Hash, Clock, Activity, ArrowLeft, RefreshCw, AlertCircle, Copy, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useBlockDetails } from '../hooks/useApi'

/**
 * Block Details Page Component
 * 
 * Displays detailed information about a specific block including:
 * - Block header information
 * - Transaction list
 * - Block statistics
 * - Navigation to previous/next blocks
 * 
 * @component
 * @returns {JSX.Element} Block details page
 */
function Block() {
  const { hash } = useParams<{ hash: string }>()
  const [copiedField, setCopiedField] = useState<string | null>(null)
  
  // Fetch block details using the hash
  const { data: blockData, loading, error, refetch } = useBlockDetails(hash || '')

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2000)
    } catch (err) {
      console.error('Failed to copy to clipboard:', err)
    }
  }

  const formatHash = (hash: string) => {
    return `${hash.substring(0, 8)}...${hash.substring(hash.length - 8)}`
  }

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleString()
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="p-2 bg-gray-100 dark:bg-dark-800 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-dark-700 rounded w-48 mb-2"></div>
            <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-32"></div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-content">
            <div className="flex items-center justify-center py-12">
              <RefreshCw className="w-8 h-8 animate-spin text-saito-600" />
              <span className="ml-3 text-gray-600 dark:text-gray-400">Loading block details...</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !blockData) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="p-2 bg-gray-100 dark:bg-dark-800 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gradient">Block Details</h1>
            <p className="text-gray-600 dark:text-gray-400">Block Hash: {hash}</p>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="text-center py-12">
              <div className="text-red-500 mb-4">
                <AlertCircle className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Block Not Found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {error || 'The requested block could not be found or may not exist.'}
              </p>
              <button
                onClick={() => refetch()}
                className="btn-primary flex items-center gap-2 mx-auto"
              >
                <RefreshCw className="w-4 h-4" />
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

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
        <div>
          <h1 className="text-3xl font-bold text-gradient">Block Details</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Block #{blockData.height || 'Unknown'}
          </p>
        </div>
      </div>

      {/* Block Information */}
      <div className="card">
        <div className="card-header">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Hash className="w-5 h-5 text-saito-600" />
            Block Information
          </h2>
        </div>
        <div className="card-content">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Block Hash */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Block Hash
              </label>
              <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-dark-700 rounded-lg">
                <code className="flex-1 font-mono text-sm break-all">
                  {blockData.hash || hash}
                </code>
                <button
                  onClick={() => copyToClipboard(blockData.hash || hash || '', 'hash')}
                  className="p-1 text-gray-400 hover:text-saito-600 transition-colors"
                >
                  {copiedField === 'hash' ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Block Height */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Block Height
              </label>
              <div className="p-3 bg-gray-50 dark:bg-dark-700 rounded-lg">
                <span className="font-mono text-lg font-semibold">
                  {blockData.height?.toLocaleString() || 'Unknown'}
                </span>
              </div>
            </div>

            {/* Timestamp */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Timestamp
              </label>
              <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-dark-700 rounded-lg">
                <Clock className="w-4 h-4 text-gray-400" />
                <span>
                  {blockData.time ? formatTimestamp(blockData.time) : 'Unknown'}
                </span>
              </div>
            </div>

            {/* Transaction Count */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Transactions
              </label>
              <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-dark-700 rounded-lg">
                <Activity className="w-4 h-4 text-gray-400" />
                <span className="font-semibold">
                  {blockData.tx?.length || 0} transactions
                </span>
              </div>
            </div>

            {/* Creator */}
            {blockData.creator && (
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Block Creator
                </label>
                <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-dark-700 rounded-lg">
                  <code className="flex-1 font-mono text-sm break-all">
                    {blockData.creator}
                  </code>
                  <button
                    onClick={() => copyToClipboard(blockData.creator, 'creator')}
                    className="p-1 text-gray-400 hover:text-saito-600 transition-colors"
                  >
                    {copiedField === 'creator' ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Previous Block */}
            {blockData.previousblockhash && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Previous Block
                </label>
                <Link
                  to={`/block/${blockData.previousblockhash}`}
                  className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-dark-700 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-600 transition-colors"
                >
                  <code className="flex-1 font-mono text-sm">
                    {formatHash(blockData.previousblockhash)}
                  </code>
                  <ArrowLeft className="w-4 h-4 text-gray-400" />
                </Link>
              </div>
            )}

            {/* Next Block */}
            {blockData.nextblockhash && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Next Block
                </label>
                <Link
                  to={`/block/${blockData.nextblockhash}`}
                  className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-dark-700 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-600 transition-colors"
                >
                  <code className="flex-1 font-mono text-sm">
                    {formatHash(blockData.nextblockhash)}
                  </code>
                  <ArrowLeft className="w-4 h-4 text-gray-400 rotate-180" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Transactions */}
      {blockData.tx && blockData.tx.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Activity className="w-5 h-5 text-saito-600" />
              Transactions ({blockData.tx.length})
            </h2>
          </div>
          <div className="card-content">
            <div className="space-y-3">
              {blockData.tx.map((tx: string, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-dark-700 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      #{index + 1}
                    </span>
                    <code className="font-mono text-sm">
                      {formatHash(tx)}
                    </code>
                  </div>
                  <Link
                    to={`/tx/${tx}`}
                    className="p-2 text-gray-400 hover:text-saito-600 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 rotate-180" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Raw Block Data (for debugging) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="card">
          <div className="card-header">
            <h2 className="text-xl font-semibold">Raw Block Data</h2>
          </div>
          <div className="card-content">
            <pre className="text-xs bg-gray-50 dark:bg-dark-700 p-4 rounded-lg overflow-auto">
              {JSON.stringify(blockData, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}

export default Block
