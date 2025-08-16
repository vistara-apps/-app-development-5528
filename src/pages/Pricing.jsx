import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSubscription } from '../contexts/SubscriptionContext'
import { Check, Crown, Activity } from 'lucide-react'

const Pricing = () => {
  const { plans, upgrade, loading } = useSubscription()
  const navigate = useNavigate()

  const handleUpgrade = async (planName) => {
    if (planName === 'free') {
      navigate('/auth')
      return
    }

    const result = await upgrade(planName)
    if (result.success) {
      navigate('/')
    }
  }

  const planFeatures = {
    free: [
      '1 Trading Bot',
      'Basic Analytics Dashboard',
      'Limited Backtesting (10 tests/month)',
      'Email Support',
      'Basic Performance Metrics'
    ],
    pro: [
      'Unlimited Trading Bots',
      'Advanced Analytics Dashboard',
      'Unlimited Backtesting',
      'Real-time Alerts',
      'API Access',
      'Priority Email Support',
      'Strategy Optimization Tools',
      'Risk Management Features'
    ],
    premium: [
      'All Pro Features',
      'AI-Powered Insights',
      'Custom Strategy Builder',
      'Portfolio Optimization',
      'Advanced Risk Analytics',
      'Dedicated Account Manager',
      '24/7 Phone Support',
      'Early Access to New Features'
    ]
  }

  return (
    <div className="min-h-screen bg-bg py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Activity className="h-12 w-12 text-accent" />
          </div>
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Unlock the full potential of your trading bots with advanced analytics and optimization tools
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {Object.entries(plans).map(([key, plan]) => (
            <div
              key={key}
              className={`relative rounded-2xl p-8 ${
                key === 'pro'
                  ? 'border-2 border-accent bg-surface shadow-2xl scale-105'
                  : 'border border-gray-700 bg-surface shadow-card'
              }`}
            >
              {key === 'pro' && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-black px-4 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-text-primary mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold text-text-primary">
                    ${plan.price}
                  </span>
                  <span className="text-text-secondary ml-2">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {planFeatures[key].map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleUpgrade(key)}
                disabled={loading}
                className={`w-full py-3 px-6 rounded-lg font-medium transition-all ${
                  key === 'pro'
                    ? 'bg-accent hover:bg-accent/90 text-black'
                    : key === 'premium'
                    ? 'bg-primary hover:bg-blue-600 text-white'
                    : 'bg-surface hover:bg-gray-700 text-text-primary border border-gray-600'
                }`}
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current mx-auto"></div>
                ) : (
                  key === 'free' ? 'Get Started' : 'Upgrade Now'
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Features Comparison */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-text-primary text-center mb-8">
            Compare Features
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full max-w-4xl mx-auto">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-4 px-6 text-text-primary font-medium">Features</th>
                  <th className="text-center py-4 px-6 text-text-primary font-medium">Free</th>
                  <th className="text-center py-4 px-6 text-text-primary font-medium">Pro</th>
                  <th className="text-center py-4 px-6 text-text-primary font-medium">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {[
                  { feature: 'Trading Bots', free: '1', pro: 'Unlimited', premium: 'Unlimited' },
                  { feature: 'Backtesting', free: '10/month', pro: 'Unlimited', premium: 'Unlimited' },
                  { feature: 'AI Insights', free: '❌', pro: '❌', premium: '✅' },
                  { feature: 'Real-time Alerts', free: '❌', pro: '✅', premium: '✅' },
                  { feature: 'API Access', free: '❌', pro: '✅', premium: '✅' },
                  { feature: 'Priority Support', free: '❌', pro: '✅', premium: '✅' },
                ].map((row, index) => (
                  <tr key={index}>
                    <td className="py-4 px-6 text-text-secondary">{row.feature}</td>
                    <td className="py-4 px-6 text-center text-text-secondary">{row.free}</td>
                    <td className="py-4 px-6 text-center text-text-secondary">{row.pro}</td>
                    <td className="py-4 px-6 text-center text-text-secondary">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-text-primary mb-8">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "Can I change my plan at any time?",
                a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately."
              },
              {
                q: "Is my trading data secure?",
                a: "Absolutely. We use bank-level encryption to protect your data and never store your private keys."
              },
              {
                q: "Do you offer refunds?",
                a: "We offer a 30-day money-back guarantee for all paid plans."
              }
            ].map((faq, index) => (
              <div key={index} className="text-left">
                <h3 className="font-semibold text-text-primary mb-2">{faq.q}</h3>
                <p className="text-text-secondary">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pricing