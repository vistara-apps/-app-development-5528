import React, { useState } from 'react'
import { useSubscription } from '../contexts/SubscriptionContext'
import { PlayCircle, Download, Clock, TrendingUp, ExternalLink } from 'lucide-react'
import LineChart from '../components/LineChart'
import DashboardCard from '../components/DashboardCard'

const Backtesting = () => {
  const { canAccess } = useSubscription()
  const [backtestResults, setBacktestResults] = useState(null)
  const [isRunning, setIsRunning] = useState(false)

  const runBacktest = async () => {
    if (!canAccess('backtesting')) {
      return
    }

    setIsRunning(true)
    
    // Simulate backtest execution
    setTimeout(() => {
      const mockResults = {
        totalReturn: 23.4,
        sharpeRatio: 1.85,
        maxDrawdown: 12.3,
        winRate: 67.8,
        totalTrades: 342,
        profitFactor: 2.1,
        equity: Array.from({ length: 100 }, (_, i) => ({
          time: `Day ${i + 1}`,
          value: 10000 + Math.random() * 2000 + i * 50
        }))
      }
      setBacktestResults(mockResults)
      setIsRunning(false)
    }, 3000)
  }

  if (!canAccess('backtesting')) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Backtesting</h1>
          <p className="text-text-secondary mt-2">Test your strategies on historical data</p>
        </div>

        <div className="card border-yellow-500 bg-yellow-500/10 text-center py-12">
          <ExternalLink className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-yellow-400 mb-2">Pro Feature</h3>
          <p className="text-text-secondary mb-4">
            Backtesting is available with Pro and Premium plans.
          </p>
          <button className="btn-primary">Upgrade to Pro</button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Backtesting</h1>
        <p className="text-text-secondary mt-2">Test your strategies on historical data</p>
      </div>

      {/* Backtest Configuration */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Strategy Configuration</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Trading Pair
              </label>
              <select className="input w-full">
                <option>BTC/USDT</option>
                <option>ETH/USDT</option>
                <option>ADA/USDT</option>
                <option>SOL/USDT</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Strategy Type
              </label>
              <select className="input w-full">
                <option>Grid Trading</option>
                <option>DCA (Dollar Cost Average)</option>
                <option>Moving Average Crossover</option>
                <option>RSI Oversold/Overbought</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Initial Capital ($)
              </label>
              <input type="number" className="input w-full" defaultValue="10000" />
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Start Date
              </label>
              <input type="date" className="input w-full" defaultValue="2023-01-01" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                End Date
              </label>
              <input type="date" className="input w-full" defaultValue="2023-12-31" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Timeframe
              </label>
              <select className="input w-full">
                <option>1 minute</option>
                <option>5 minutes</option>
                <option>15 minutes</option>
                <option>1 hour</option>
                <option>4 hours</option>
                <option>1 day</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="mt-6">
          <button
            onClick={runBacktest}
            disabled={isRunning}
            className="btn-primary flex items-center space-x-2"
          >
            {isRunning ? (
              <Clock className="h-4 w-4 animate-spin" />
            ) : (
              <PlayCircle className="h-4 w-4" />
            )}
            <span>{isRunning ? 'Running Backtest...' : 'Run Backtest'}</span>
          </button>
        </div>
      </div>

      {/* Backtest Results */}
      {backtestResults && (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DashboardCard
              title="Total Return"
              value={`${backtestResults.totalReturn}%`}
              change="vs Buy & Hold: +15.2%"
              icon={TrendingUp}
              variant="highlight"
            />
            <DashboardCard
              title="Sharpe Ratio"
              value={backtestResults.sharpeRatio.toString()}
              change="Risk-adjusted return"
            />
            <DashboardCard
              title="Max Drawdown"
              value={`${backtestResults.maxDrawdown}%`}
              change="Peak to trough"
            />
            <DashboardCard
              title="Win Rate"
              value={`${backtestResults.winRate}%`}
              change={`${backtestResults.totalTrades} total trades`}
            />
          </div>

          {/* Equity Curve */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-text-primary">Equity Curve</h2>
              <button className="btn-secondary flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Export Results</span>
              </button>
            </div>
            <LineChart data={backtestResults.equity} color="#10B981" />
          </div>

          {/* Detailed Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Performance Metrics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Profit Factor</span>
                  <span className="text-text-primary">{backtestResults.profitFactor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Total Trades</span>
                  <span className="text-text-primary">{backtestResults.totalTrades}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Winning Trades</span>
                  <span className="text-green-400">
                    {Math.round(backtestResults.totalTrades * backtestResults.winRate / 100)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Losing Trades</span>
                  <span className="text-red-400">
                    {backtestResults.totalTrades - Math.round(backtestResults.totalTrades * backtestResults.winRate / 100)}
                  </span>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Strategy Parameters</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Initial Capital</span>
                  <span className="text-text-primary">$10,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Final Capital</span>
                  <span className="text-green-400">
                    ${(10000 * (1 + backtestResults.totalReturn / 100)).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Trading Fees</span>
                  <span className="text-text-primary">0.1%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Slippage</span>
                  <span className="text-text-primary">0.05%</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Backtesting