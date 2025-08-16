import React, { useState } from 'react'
import { useSubscription } from '../contexts/SubscriptionContext'
import DashboardCard from '../components/DashboardCard'
import LineChart from '../components/LineChart'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, DollarSign, Activity, Brain, ExternalLink } from 'lucide-react'

const Analytics = () => {
  const { canAccess } = useSubscription()
  
  const [timeRange, setTimeRange] = useState('30d')
  const [selectedBot, setSelectedBot] = useState('all')

  // Mock data
  const performanceData = [
    { time: 'Week 1', value: 1000 },
    { time: 'Week 2', value: 1150 },
    { time: 'Week 3', value: 1080 },
    { time: 'Week 4', value: 1250 },
  ]

  const tradeDistribution = [
    { name: 'Profitable', value: 68.4, color: '#10B981' },
    { name: 'Loss', value: 31.6, color: '#EF4444' },
  ]

  const hourlyActivity = [
    { hour: '00', trades: 12 },
    { hour: '04', trades: 8 },
    { hour: '08', trades: 25 },
    { hour: '12', trades: 32 },
    { hour: '16', trades: 28 },
    { hour: '20', trades: 18 },
  ]

  const aiInsights = [
    {
      title: "Optimal Trading Hours",
      description: "Your bots perform 23% better between 8 AM - 2 PM UTC.",
      confidence: 87
    },
    {
      title: "Strategy Recommendation",
      description: "Consider increasing grid density during low volatility periods.",
      confidence: 74
    },
    {
      title: "Risk Alert",
      description: "Current drawdown approaching your risk threshold of 15%.",
      confidence: 92
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Analytics</h1>
          <p className="text-text-secondary mt-2">Deep dive into your trading performance</p>
        </div>
        
        <div className="flex space-x-3">
          <select 
            value={selectedBot}
            onChange={(e) => setSelectedBot(e.target.value)}
            className="input"
          >
            <option value="all">All Bots</option>
            <option value="arbitrage">Arbitrage Bot</option>
            <option value="grid">Grid Bot</option>
            <option value="dca">DCA Bot</option>
          </select>
          
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Profit"
          value="$3,847.52"
          change="+12.5% vs last period"
          icon={DollarSign}
          variant="highlight"
        />
        <DashboardCard
          title="Sharpe Ratio"
          value="1.87"
          change="Risk-adjusted returns"
          icon={TrendingUp}
        />
        <DashboardCard
          title="Total Trades"
          value="1,247"
          change="38 avg per day"
          icon={Activity}
        />
        <DashboardCard
          title="Best Strategy"
          value="Grid Trading"
          change="68% win rate"
          icon={Brain}
        />
      </div>

      {/* Performance Chart */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Portfolio Performance</h2>
        <LineChart data={performanceData} color="#3B82F6" />
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trade Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Trade Win/Loss Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={tradeDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {tradeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center space-x-4 mt-4">
            {tradeDistribution.map((item, index) => (
              <div key={index} className="flex items-center">
                <div 
                  className="w-3 h-3 rounded-full mr-2" 
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-sm text-text-secondary">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hourly Activity */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Hourly Trading Activity</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={hourlyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="hour" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '6px',
                  color: '#F9FAFB'
                }}
              />
              <Bar dataKey="trades" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insights */}
      {canAccess('aiInsights') ? (
        <div className="card">
          <h2 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
            <Brain className="h-5 w-5 mr-2 text-accent" />
            AI-Powered Insights
          </h2>
          <div className="space-y-4">
            {aiInsights.map((insight, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-text-primary">{insight.title}</h4>
                  <span className="text-xs px-2 py-1 bg-accent rounded text-black font-medium">
                    {insight.confidence}% confidence
                  </span>
                </div>
                <p className="text-text-secondary text-sm">{insight.description}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="card border-accent/30 bg-accent/10">
          <div className="flex items-center space-x-3">
            <Brain className="h-8 w-8 text-accent" />
            <div className="flex-1">
              <h3 className="font-semibold text-accent mb-1">AI Insights Available</h3>
              <p className="text-text-secondary text-sm">
                Get AI-powered trading insights and optimization recommendations with Premium.
              </p>
            </div>
            <button className="btn-primary">Upgrade</button>
          </div>
        </div>
      )}

      {/* Strategy Performance Breakdown */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Strategy Performance Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Strategy</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">P&L</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Win Rate</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Trades</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Avg Trade</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Max DD</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              <tr>
                <td className="px-4 py-3 text-text-primary">Arbitrage</td>
                <td className="px-4 py-3 text-green-400">+$1,234.56</td>
                <td className="px-4 py-3 text-text-primary">72.3%</td>
                <td className="px-4 py-3 text-text-primary">456</td>
                <td className="px-4 py-3 text-text-primary">$2.71</td>
                <td className="px-4 py-3 text-text-primary">5.2%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-text-primary">Grid Trading</td>
                <td className="px-4 py-3 text-green-400">+$856.78</td>
                <td className="px-4 py-3 text-text-primary">68.9%</td>
                <td className="px-4 py-3 text-text-primary">234</td>
                <td className="px-4 py-3 text-text-primary">$3.66</td>
                <td className="px-4 py-3 text-text-primary">8.1%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-text-primary">DCA</td>
                <td className="px-4 py-3 text-red-400">-$123.45</td>
                <td className="px-4 py-3 text-text-primary">45.6%</td>
                <td className="px-4 py-3 text-text-primary">89</td>
                <td className="px-4 py-3 text-text-primary">-$1.39</td>
                <td className="px-4 py-3 text-text-primary">12.7%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Analytics