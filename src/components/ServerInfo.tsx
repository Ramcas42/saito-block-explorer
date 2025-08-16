import { Server, Wallet, Activity, Clock } from 'lucide-react'

function ServerInfo() {
  // Mock data based on the current Saito explorer
  const serverData = {
    address: 'gufTc5kGEHqtkxPnb7ajCb9TtLkDRoividGySYsJjncw',
    balance: '61,000,000.0',
    mempool: 1,
    lastUpdated: new Date().toLocaleString()
  }

  return (
    <div className="card animate-slide-up">
      <div className="card-header">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Server className="w-6 h-6 text-saito-600" />
          Server Information
        </h2>
      </div>
      <div className="card-content">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Server Address */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Wallet className="w-4 h-4" />
              Server Address
            </div>
            <div className="font-mono text-sm bg-gray-100 dark:bg-dark-700 p-3 rounded-lg border break-all">
              {serverData.address}
            </div>
          </div>

          {/* Balance */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Wallet className="w-4 h-4" />
              Balance
            </div>
            <div className="text-2xl font-bold text-saito-600">
              {serverData.balance} <span className="text-sm font-normal text-gray-500">SAITO</span>
            </div>
          </div>

          {/* Mempool */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Activity className="w-4 h-4" />
              Mempool
            </div>
            <div className="text-2xl font-bold">
              {serverData.mempool} <span className="text-sm font-normal text-gray-500">transaction{serverData.mempool !== 1 ? 's' : ''}</span>
            </div>
            <div className="badge badge-info">
              Active
            </div>
          </div>

          {/* Last Updated */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Clock className="w-4 h-4" />
              Last Updated
            </div>
            <div className="text-sm font-medium">
              {serverData.lastUpdated}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServerInfo
