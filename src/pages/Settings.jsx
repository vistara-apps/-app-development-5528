import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useSubscription } from '../contexts/SubscriptionContext'
import { User, Bell, Shield, CreditCard, Key, Crown } from 'lucide-react'

const Settings = () => {
  const { user } = useAuth()
  const { currentPlan, plans } = useSubscription()
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'api', name: 'API Keys', icon: Key },
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">Profile Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    className="input w-full" 
                    value={user?.email || ''} 
                    disabled 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Display Name
                  </label>
                  <input 
                    type="text" 
                    className="input w-full" 
                    placeholder="Enter display name" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Timezone
                  </label>
                  <select className="input w-full">
                    <option>UTC</option>
                    <option>EST</option>
                    <option>PST</option>
                    <option>GMT</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Preferred Currency
                  </label>
                  <select className="input w-full">
                    <option>USD</option>
                    <option>EUR</option>
                    <option>GBP</option>
                    <option>BTC</option>
                  </select>
                </div>
              </div>
              <button className="btn-primary mt-4">Save Changes</button>
            </div>
          </div>
        )

      case 'notifications':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { label: 'Trading Alerts', description: 'Get notified when trades are executed' },
                  { label: 'Bot Status Changes', description: 'Alerts when bots start, stop, or encounter errors' },
                  { label: 'Performance Updates', description: 'Daily/weekly performance summaries' },
                  { label: 'Security Alerts', description: 'Notifications about login attempts and API usage' },
                  { label: 'Marketing Updates', description: 'Product updates and promotional offers' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                    <div>
                      <h4 className="font-medium text-text-primary">{item.label}</h4>
                      <p className="text-sm text-text-secondary">{item.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 'security':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">Security Settings</h3>
              <div className="space-y-4">
                <div className="p-4 bg-gray-800 rounded-lg">
                  <h4 className="font-medium text-text-primary mb-2">Change Password</h4>
                  <div className="space-y-3">
                    <input type="password" className="input w-full" placeholder="Current password" />
                    <input type="password" className="input w-full" placeholder="New password" />
                    <input type="password" className="input w-full" placeholder="Confirm new password" />
                    <button className="btn-primary">Update Password</button>
                  </div>
                </div>
                
                <div className="p-4 bg-gray-800 rounded-lg">
                  <h4 className="font-medium text-text-primary mb-2">Two-Factor Authentication</h4>
                  <p className="text-text-secondary text-sm mb-3">
                    Add an extra layer of security to your account
                  </p>
                  <button className="btn-secondary">Enable 2FA</button>
                </div>

                <div className="p-4 bg-gray-800 rounded-lg">
                  <h4 className="font-medium text-text-primary mb-2">Active Sessions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-text-primary">Current Session</p>
                        <p className="text-sm text-text-secondary">Chrome on Windows • Active now</p>
                      </div>
                      <span className="text-green-400 text-sm">Current</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'billing':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">Billing & Subscription</h3>
              
              <div className="p-4 bg-gray-800 rounded-lg mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-text-primary">Current Plan</h4>
                    <p className="text-text-secondary capitalize">{currentPlan} Plan</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Crown className="h-5 w-5 text-accent" />
                    <span className="font-semibold text-text-primary">
                      ${plans[currentPlan]?.price || 0}/month
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {Object.entries(plans).map(([key, plan]) => (
                  <div 
                    key={key}
                    className={`p-4 rounded-lg border ${
                      currentPlan === key 
                        ? 'border-accent bg-accent/10' 
                        : 'border-gray-700 bg-gray-800'
                    }`}
                  >
                    <h4 className="font-semibold text-text-primary">{plan.name}</h4>
                    <p className="text-2xl font-bold text-text-primary mt-2">
                      ${plan.price}<span className="text-sm font-normal">/mo</span>
                    </p>
                    <ul className="mt-4 space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="text-sm text-text-secondary">
                          • {feature}
                        </li>
                      ))}
                    </ul>
                    {currentPlan !== key && (
                      <button className="btn-primary w-full mt-4">
                        {currentPlan === 'free' ? 'Upgrade' : 'Change Plan'}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 'api':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">API Keys Management</h3>
              
              <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg mb-6">
                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-yellow-400 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-400">Security Notice</h4>
                    <p className="text-sm text-text-secondary mt-1">
                      API keys are encrypted and stored securely. Never share your API keys with anyone.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { name: 'Binance API Key', exchange: 'Binance', status: 'Active', permissions: 'Read, Trade' },
                  { name: 'Coinbase Pro API', exchange: 'Coinbase Pro', status: 'Active', permissions: 'Read Only' },
                ].map((apiKey, index) => (
                  <div key={index} className="p-4 bg-gray-800 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-text-primary">{apiKey.name}</h4>
                        <p className="text-sm text-text-secondary">
                          {apiKey.exchange} • {apiKey.permissions}
                        </p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          apiKey.status === 'Active' 
                            ? 'bg-green-800 text-green-200' 
                            : 'bg-red-800 text-red-200'
                        }`}>
                          {apiKey.status}
                        </span>
                        <button className="btn-secondary text-sm">Edit</button>
                        <button className="text-red-400 hover:text-red-300 text-sm">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button className="btn-primary">Add New API Key</button>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-2">Manage your account and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-gray-700'
                }`}
              >
                <tab.icon className="mr-3 h-5 w-5" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="card">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings