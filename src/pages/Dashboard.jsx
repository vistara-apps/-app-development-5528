import React, { useState, useEffect } from 'react'
import DashboardCard from '../components/DashboardCard'
import LineChart from '../components/LineChart'
import DataTable from '../components/DataTable'
import { TrendingUp, TrendingDown, DollarSign, Activity, Bot } from 'lucide-react'

const Dashboard = () => {
  const [performanceData, setPerformanceData] = useState([])
  const [recentTrades, setRecentTrades] = useState([])

  useEffect(() => {
    // Mock data generation
    const generatePerformanceData = () => {
      const data = []
      for (let i = 0; i < 30; i++) {
        data.push({
          time: `Day ${i + 1}`,
          value: 1000 + Math.random() * 500 + i * 10
        })
      }
      setPerformanceData(data)
    }

    const generateRecentTrades = () => {
      const trades = [
        { pair: 'BTC/USDT', type: 'BUY', amount: '0.1', price: '$45,230', profit: '+$125.50', time: '2 min ago' },
        { pair: 'ETH/USDT', type: 'SELL', amount: '2.5', price: '$2,890', profit: '-$45.20', time: '5 min ago' },
        { pair: 'ADA/USDT', type: 'BUY', amount: '1000', price: '$0.52', profit: '+$78.90', time: '12 min ago' },
        { pair: 'SOL/USDT', type: 'SELL', amount: '15', price: '$68.45', profit: '+$234.50', time: '18 min ago' },
      ]
      setRecentTrades(trades)
    }

    generatePerformanceData()
    generateRecentTrades()
  }, [])

  const tradeColumns = [
    { header: 'Pair', accessor: 'pair' },
    { header: 'Type', cell: (row) => (
      <span className={`px-2 py-1 rounded text-xs font-medium ${
        row.type === 'BUY' ? 'bg-green-800 text-green-200' : 'bg-red-800 text-red-200'
      }`}>
        {row.type}
      </span>
    )},
    { header: 'Amount', accessor: 'amount' },
    { header: 'Price', accessor: 'price' },
    { header: 'Profit/Loss', cell: (row) => (
      <span className={row.profit.includes('+') ? 'text-green-400' : 'text-red-400'}>
        {row.profit}
      </span>
    )},
    { header: 'Time', accessor: 'time' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-2">Monitor your trading bot performance in real-time</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total P&L"
          value="$3,847.52"
          change="+12.5% this week"
          icon={DollarSign}
          variant="highlight"
        />
        <DashboardCard
          title="Win Rate"
          value="68.4%"
          change="+2.1% this week"
          icon={TrendingUp}
        />
        <DashboardCard
          title="Active Bots"
          value="3"
          change="All running"
          icon={Bot}
        />
        <DashboardCard
          title="Max Drawdown"
          value="8.2%"
          change="-1.3% this week"
          icon={TrendingDown}
        />
      </div>

      {/* Performance Chart */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Portfolio Performance (30 Days)</h2>
        <LineChart data={performanceData} color="#10B981" />
      </div>

      {/* Recent Trades */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Trades</h2>
        <DataTable columns={tradeColumns} data={recentTrades} />
      </div>

      {/* Bot Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DashboardCard
          title="Arbitrage Bot"
          value="Running"
          change="Uptime: 99.2%"
          icon={Activity}
        >
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">24h P&L:</span>
              <span className="text-green-400">+$234.56</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Trades:</span>
              <span className="text-text-primary">47</span>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard
          title="Grid Bot"
          value="Running"
          change="Uptime: 98.7%"
          icon={Activity}
        >
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">24h P&L:</span>
              <span className="text-green-400">+$156.78</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Trades:</span>
              <span className="text-text-primary">23</span>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard
          title="DCA Bot"
          value="Paused"
          change="Last run: 2h ago"
          icon={Activity}
        >
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">24h P&L:</span>
              <span className="text-red-400">-$23.45</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Trades:</span>
              <span className="text-text-primary">8</span>
            </div>
          </div>
        </DashboardCard>
      </div>
    </div>
  )
}

export default Dashboard