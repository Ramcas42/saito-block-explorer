import { useParams } from 'react-router-dom'
import { Wallet, ArrowLeft, Copy, Clock, Hash, Activity } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

/**
 * Mock address data
 */
const MOCK_ADDRESS_DATA = {
  balance: '1,234.567 SAITO',
  balanceUSD: '$5.43',
  txCount: 156,
  lastActivity: '2 hours ago',
  type: 'wallet',
  transactions: [
    {
      hash: '0x567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234',
      type: 'in',
      amount: '100.000 SAITO',
      from: '0x8ba1f109551bD432803012645Hac136c772c3',
      timestamp: '3 hours ago',
      status: 'confirmed'
    },
    {
      hash: '0x90abcdef1234567890abcdef1234567890abcdef1234567890abcdef12345678',
      type: 'out',
      amount: '50.000 SAITO',
      to: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
      timestamp: '1 day ago',
      status: 'confirmed'
    },
    {
      hash: '0xdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abc',
      type: 'in',
      amount: '25.000 SAITO',
      from: '0x1234567890abcdef1234567890abcdef1234567890',
      timestamp: '2 days ago',
      status: 'confirmed'
    }
  ]
}

function Address() {
  const { address } = useParams<{ address: string }>()
  const [copiedAddress, setCopiedAddress] = useState(false)

  /**
   * Copies address to clipboard
   */
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(address || '')
      setCopiedAddress(true)
      setTimeout(() => setCopiedAddress(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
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
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gradient">Address Details</h1>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-gray-600 dark:text-gray-400 font-mono text-sm break-all">{address}</p>
            <button
              onClick={copyToClipboard}
              className="p-1 text-gray-400 hover:text-saito-600 transition-colors"
              title="Copy address"
            >
              {copiedAddress ? (
                <span className="text-green-500">✓</span>
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Address Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Wallet className="w-5 h-5 text-saito-600" />
              Balance
            </h3>
          </div>
          <div className="card-content">
            <div className="text-2xl font-bold text-saito-600">{MOCK_ADDRESS_DATA.balance}</div>
            <div className="text-sm text-gray-500 dark:text-saito-400">{MOCK_ADDRESS_DATA.balanceUSD}</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Hash className="w-5 h-5 text-saito-600" />
              Transactions
            </h3>
          </div>
          <div className="card-content">
            <div className="text-2xl font-bold text-saito-600">{MOCK_ADDRESS_DATA.txCount}</div>
            <div className="text-sm text-gray-500 dark:text-saito-400">Total transactions</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Clock className="w-5 h-5 text-saito-600" />
              Last Activity
            </h3>
          </div>
          <div className="card-content">
            <div className="text-lg font-semibold text-saito-600">{MOCK_ADDRESS_DATA.lastActivity}</div>
            <div className="text-sm text-gray-500 dark:text-saito-400">Recent transaction</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Activity className="w-5 h-5 text-saito-600" />
              Type
            </h3>
          </div>
          <div className="card-content">
            <div className="text-lg font-semibold text-saito-600 capitalize">{MOCK_ADDRESS_DATA.type}</div>
            <div className="text-sm text-gray-500 dark:text-saito-400">Address type</div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <div className="card-header">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Hash className="w-5 h-5 text-saito-600" />
            Recent Transactions
          </h2>
        </div>
        <div className="card-content">
          <div className="space-y-4">
            {MOCK_ADDRESS_DATA.transactions.map((tx, index) => (
              <div key={index} className="p-4 border border-gray-200 dark:border-saito-700/30 rounded-lg hover:bg-gray-50 dark:hover:bg-saito-800/20 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        <Hash className="w-4 h-4 text-saito-600" />
                        <span className="font-mono text-sm text-saito-600">
                          {tx.hash.slice(0, 16)}...{tx.hash.slice(-16)}
                        </span>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        tx.type === 'in' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                      }`}>
                        {tx.type === 'in' ? 'Received' : 'Sent'}
                      </span>
                      <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                        {tx.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-saito-400">Amount</span>
                        <div className={`font-semibold ${
                          tx.type === 'in' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {tx.type === 'in' ? '+' : '-'}{tx.amount}
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-saito-400">
                          {tx.type === 'in' ? 'From' : 'To'}
                        </span>
                        <div className="font-mono text-xs text-gray-600 dark:text-saito-300">
                          {tx.type === 'in' 
                            ? `${tx.from?.slice(0, 8) || 'Unknown'}...${tx.from?.slice(-6) || ''}`
                            : `${tx.to?.slice(0, 8) || 'Unknown'}...${tx.to?.slice(-6) || ''}`
                          }
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-saito-400">Time</span>
                        <div className="font-semibold">{tx.timestamp}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Link
                      to={`/tx/${tx.hash}`}
                      className="px-3 py-1 bg-saito-600 text-white rounded hover:bg-saito-700 transition-colors text-sm"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Address
