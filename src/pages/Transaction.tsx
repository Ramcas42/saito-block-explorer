import { useParams } from 'react-router-dom'
import { Hash, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

function Transaction() {
  const { hash } = useParams<{ hash: string }>()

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
          <h1 className="text-3xl font-bold text-gradient">Transaction Details</h1>
          <p className="text-gray-600 dark:text-gray-400">Transaction Hash: {hash}</p>
        </div>
      </div>

      {/* Transaction Information */}
      <div className="card">
        <div className="card-header">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Hash className="w-5 h-5 text-saito-600" />
            Transaction Information
          </h2>
        </div>
        <div className="card-content">
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">
            <Hash className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">Transaction Details Coming Soon</h3>
            <p>This page will show detailed transaction information when connected to the backend API.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Transaction
