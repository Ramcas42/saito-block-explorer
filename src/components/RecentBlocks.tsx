import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ExternalLink, Hash, Clock, User, Activity } from 'lucide-react'
import { clsx } from 'clsx'

interface Block {
  id: number
  hash: string
  txCount: number
  previousBlock: string
  creator: string
  timestamp: string
  isStarred?: boolean
}

function RecentBlocks() {
  const [currentPage, setCurrentPage] = useState(1)
  const blocksPerPage = 10

  // Mock data based on the current Saito explorer
  const blocks: Block[] = [
    {
      id: 640861,
      hash: '8b815bd98fbbd56f1f394bc5f99c6f57822f27e8083af838771f879a6c85e6c3',
      txCount: 3,
      previousBlock: '1966c91536f2ea6243d3de92243f346ee25a1344687621ec87b5060749a380c1',
      creator: 'zYCCXRZt2DyPD9UmxRfwFgLTNAqCd5VE8RuNneg4aNMK',
      timestamp: '2025-08-11 16:20:16',
      isStarred: true
    },
    {
      id: 640860,
      hash: '1966c91536f2ea6243d3de92243f346ee25a1344687621ec87b5060749a380c1',
      txCount: 9,
      previousBlock: '291b50b4037233cfd12e2837d31f745050a37b1a6750ded93c14f79ab66ae18d',
      creator: 'zYCCXRZt2DyPD9UmxRfwFgLTNAqCd5VE8RuNneg4aNMK',
      timestamp: '2025-08-11 16:20:06'
    },
    {
      id: 640859,
      hash: '291b50b4037233cfd12e2837d31f745050a37b1a6750ded93c14f79ab66ae18d',
      txCount: 8,
      previousBlock: '366eb035d242f8be983bc7d54ff22e96403f5d088ba747b164cbfb0168775a11',
      creator: 'zYCCXRZt2DyPD9UmxRfwFgLTNAqCd5VE8RuNneg4aNMK',
      timestamp: '2025-08-11 16:19:55'
    },
    {
      id: 640858,
      hash: '366eb035d242f8be983bc7d54ff22e96403f5d088ba747b164cbfb0168775a11',
      txCount: 6,
      previousBlock: '713f85a5b03900021a91cb1104927a80e7ca04534fb32d45a571435728c8e474',
      creator: 'gufTc5kGEHqtkxPnb7ajCb9TtLkDRoividGySYsJjncw',
      timestamp: '2025-08-11 16:19:46'
    },
    {
      id: 640857,
      hash: '713f85a5b03900021a91cb1104927a80e7ca04534fb32d45a571435728c8e474',
      txCount: 4,
      previousBlock: '7c2ee37076641bf9b17588848d27bf4d405f7198d86a43c8d17e3b6c0b7a108f',
      creator: 'gufTc5kGEHqtkxPnb7ajCb9TtLkDRoividGySYsJjncw',
      timestamp: '2025-08-11 16:19:36'
    }
  ]

  const totalPages = Math.ceil(blocks.length / blocksPerPage)
  const startIndex = (currentPage - 1) * blocksPerPage
  const endIndex = startIndex + blocksPerPage
  const currentBlocks = blocks.slice(startIndex, endIndex)

  const formatHash = (hash: string) => {
    return `${hash.slice(0, 8)}...${hash.slice(-8)}`
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 8)}...${address.slice(-8)}`
  }

  return (
    <div className="card animate-slide-up">
      <div className="card-header">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Activity className="w-6 h-6 text-saito-600" />
            Recent Blocks
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Showing {startIndex + 1}-{Math.min(endIndex, blocks.length)} of {blocks.length}
            </span>
          </div>
        </div>
      </div>
      <div className="card-content p-0">
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-dark-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Block
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Hash
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Transactions
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Creator
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-dark-700">
              {currentBlocks.map((block) => (
                <tr 
                  key={block.id} 
                  className={clsx(
                    'hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors',
                    block.isStarred && 'bg-gradient-to-r from-saito-50 to-saito-purple-50 dark:from-saito-900/20 dark:to-saito-purple-800/10'
                  )}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {block.isStarred && <span className="text-yellow-500">⭐</span>}
                      <span className="text-sm font-medium text-saito-600">#{block.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <code className="text-sm bg-gray-100 dark:bg-dark-600 px-2 py-1 rounded">
                      {formatHash(block.hash)}
                    </code>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="badge badge-info">{block.txCount} tx</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <code className="text-sm">{formatAddress(block.creator)}</code>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                    {block.timestamp}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link
                      to={`/block/${block.hash}`}
                      className="text-saito-600 hover:text-saito-700 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4 p-6">
          {currentBlocks.map((block) => (
            <div 
              key={block.id} 
              className={clsx(
                'p-4 rounded-lg border border-gray-200 dark:border-dark-600',
                block.isStarred && 'bg-gradient-to-r from-saito-50 to-saito-purple-50 dark:from-saito-900/20 dark:to-saito-purple-800/10 border-saito-200 dark:border-saito-700'
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {block.isStarred && <span className="text-yellow-500">⭐</span>}
                  <h3 className="font-semibold text-saito-600">Block #{block.id}</h3>
                </div>
                <Link
                  to={`/block/${block.hash}`}
                  className="text-saito-600 hover:text-saito-700 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Hash className="w-4 h-4 text-gray-400" />
                  <code className="bg-gray-100 dark:bg-dark-600 px-2 py-1 rounded text-xs">
                    {formatHash(block.hash)}
                  </code>
                </div>
                
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-gray-400" />
                  <span className="badge badge-info">{block.txCount} transactions</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-400" />
                  <code className="text-xs">{formatAddress(block.creator)}</code>
                </div>
                
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 dark:text-gray-400">{block.timestamp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="border-t border-gray-200 dark:border-dark-700 px-6 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 dark:bg-dark-700 rounded hover:bg-gray-200 dark:hover:bg-dark-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                                      className={clsx(
                    'px-3 py-1 text-sm rounded transition-colors',
                    page === currentPage
                      ? 'bg-gradient-to-r from-saito-600 to-saito-700 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-dark-700 hover:bg-gray-200 dark:hover:bg-dark-600'
                  )}
                  >
                    {page}
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 dark:bg-dark-700 rounded hover:bg-gray-200 dark:hover:bg-dark-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default RecentBlocks
