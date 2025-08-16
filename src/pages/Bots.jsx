import React, { useState } from 'react'
import { useSubscription } from '../contexts/SubscriptionContext'
import { Plus, Settings, Play, Pause, Trash2, ExternalLink } from 'lucide-react'
import DataTable from '../components/DataTable'
import DashboardCard from '../components/DashboardCard'

const Bots = () => {
  const { canAccess } = useSubscription()
  const [bots, setBots] = useState([
    {
      id: 1,
      name: 'Arbitrage Bot',
      exchange: 'Binance',
      strategy: 'Arbitrage',
      status: 'running',
      pnl: '+$1,234.56',
      uptime: '99.2%',
      lastActive: '1 min ago'
    },
    {
      id: 2,
      name: 'Grid Bot',
      exchange: 'Coinbase Pro',
      strategy: 'Grid Trading',
      status: 'running',
      pnl: '+$856.78',
      uptime: '98.7%',
      lastActive: '2 min ago'
    },
    {
      id: 3,
      name: 'DCA Bot',
      exchange: 'Kraken',
      strategy: 'DCA',
      status: 'paused',
      pnl: '-$123.45',
      uptime: '95.4%',
      lastActive: '2h ago'
    }
  ])

  const [showAddBot, setShowAddBot] = useState(false)

  const toggleBotStatus = (botId) => {
    setBots(bots.map(bot => {
      if (bot.id === botId) {
        return {
          ...bot,
          status: bot.status === 'running' ? 'paused' : 'running'
        }
      }
      return bot
    }))
  }

  const deleteBot = (botId) => {
    setBots(bots.filter(bot => bot.id !== botId))
  }

  const botColumns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Exchange', accessor: 'exchange' },
    { header: 'Strategy', accessor: 'strategy' },
    { 
      header: 'Status', 
      cell: (row) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          row.status === 'running' 
            ? 'bg-green-800 text-green-200' 
            : 'bg-yellow-800 text-yellow-200'
        }`}>
          {row.status}
        </span>
      )
    },
    { 
      header: 'P&L', 
      cell: (row) => (
        <span className={row.pnl.includes('+') ? 'text-green-400' : 'text-red-400'}>
          {row.pnl}
        </span>
      )
    },
    { header: 'Uptime', accessor: 'uptime' },
    { header: 'Last Active', accessor: 'lastActive' },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex space-x-2">
          <button
            onClick={() => toggleBotStatus(row.id)}
            className="p-1 hover:bg-gray-700 rounded"
          >
            {row.status === 'running' ? (
              <Pause className="h-4 w-4 text-yellow-400" />
            ) : (
              <Play className="h-4 w-4 text-green-400" />
            )}
          </button>
          <button className="p-1 hover:bg-gray-700 rounded">
            <Settings className="h-4 w-4 text-text-secondary" />
          </button>
          <button 
            onClick={() => deleteBot(row.id)}
            className="p-1 hover:bg-gray-700 rounded"
          >
            <Trash2 className="h-4 w-4 text-red-400" />
          </button>
        </div>
      )
    }
  ]

  const canAddMoreBots = canAccess('unlimitedBots') || bots.length < 1

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Trading Bots</h1>
          <p className="text-text-secondary mt-2">Manage and monitor your trading bots</p>
        </div>
        <button
          onClick={() => setShowAddBot(true)}
          disabled={!canAddMoreBots}
          className={`btn-primary flex items-center space-x-2 ${
            !canAddMoreBots ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <Plus className="h-4 w-4" />
          <span>Add Bot</span>
        </button>
      </div>

      {!canAddMoreBots && (
        <div className="card border-yellow-500 bg-yellow-500/10">
          <div className="flex items-center space-x-2">
            <ExternalLink className="h-5 w-5 text-yellow-400" />
            <div>
              <h3 className="font-medium text-yellow-400">Upgrade Required</h3>
              <p className="text-sm text-text-secondary">
                Free plan allows 1 bot. Upgrade to Pro for unlimited bots.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Bot Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard
          title="Total Bots"
          value={bots.length.toString()}
          change={`${bots.filter(b => b.status === 'running').length} running`}
        />
        <DashboardCard
          title="Combined P&L"
          value="$1,967.89"
          change="+8.4% today"
        />
        <DashboardCard
          title="Avg Uptime"
          value="97.8%"
          change="Last 30 days"
        />
      </div>

      {/* Bots Table */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Your Bots</h2>
        <DataTable columns={botColumns} data={bots} />
      </div>

      {/* Add Bot Modal */}
      {showAddBot && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md mx-4 shadow-modal">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Add New Bot</h3>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Bot Name
                </label>
                <input type="text" className="input w-full" placeholder="My Trading Bot" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Exchange
                </label>
                <select className="input w-full">
                  <option>Binance</option>
                  <option>Coinbase Pro</option>
                  <option>Kraken</option>
                  <option>KuCoin</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Strategy Type
                </label>
                <select className="input w-full">
                  <option>Grid Trading</option>
                  <option>DCA (Dollar Cost Average)</option>
                  <option>Arbitrage</option>
                  <option>Momentum</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  API Key
                </label>
                <input type="password" className="input w-full" placeholder="Enter API key" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Secret Key
                </label>
                <input type="password" className="input w-full" placeholder="Enter secret key" />
              </div>
            </form>
            
            <div className="flex space-x-3 mt-6">
              <button 
                onClick={() => setShowAddBot(false)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowAddBot(false)}
                className="btn-primary flex-1"
              >
                Add Bot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Bots