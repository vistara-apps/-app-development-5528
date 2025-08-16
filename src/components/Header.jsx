import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useSubscription } from '../contexts/SubscriptionContext'
import { Bell, Crown, User, LogOut } from 'lucide-react'

const Header = () => {
  const { user, signOut } = useAuth()
  const { currentPlan } = useSubscription()

  const getPlanBadge = () => {
    const badges = {
      free: { text: 'Free', color: 'bg-gray-500' },
      pro: { text: 'Pro', color: 'bg-primary' },
      premium: { text: 'Premium', color: 'bg-accent' }
    }
    
    const badge = badges[currentPlan] || badges.free
    
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-md text-white ${badge.color}`}>
        {badge.text}
      </span>
    )
  }

  return (
    <header className="bg-surface border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-semibold text-text-primary">
            Welcome back, {user?.email?.split('@')[0]}
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-text-secondary hover:text-text-primary rounded-md hover:bg-gray-700">
            <Bell className="h-5 w-5" />
          </button>
          
          {getPlanBadge()}
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm text-text-primary">{user?.email}</span>
            </div>
            
            <button
              onClick={signOut}
              className="p-2 text-text-secondary hover:text-text-primary rounded-md hover:bg-gray-700"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header