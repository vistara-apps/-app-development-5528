import React, { createContext, useContext, useState } from 'react'
import { useAuth } from './AuthContext'

const SubscriptionContext = createContext()

export const useSubscription = () => {
  const context = useContext(SubscriptionContext)
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider')
  }
  return context
}

export const SubscriptionProvider = ({ children }) => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)

  const plans = {
    free: {
      name: 'Free',
      price: 0,
      features: ['1 Bot', 'Basic Analytics', 'Limited Backtesting']
    },
    pro: {
      name: 'Pro',
      price: 29,
      features: ['Unlimited Bots', 'Advanced Analytics', 'Full Backtesting', 'Email Alerts']
    },
    premium: {
      name: 'Premium',
      price: 99,
      features: ['All Pro Features', 'AI Insights', 'Priority Support', 'Custom Strategies']
    }
  }

  const canAccess = (feature) => {
    const tier = user?.subscriptionTier || 'free'
    
    const permissions = {
      free: ['dashboard', 'basicAnalytics', 'oneBot'],
      pro: ['dashboard', 'basicAnalytics', 'advancedAnalytics', 'unlimitedBots', 'backtesting'],
      premium: ['dashboard', 'basicAnalytics', 'advancedAnalytics', 'unlimitedBots', 'backtesting', 'aiInsights']
    }

    return permissions[tier]?.includes(feature) || false
  }

  const upgrade = async (planName) => {
    setLoading(true)
    try {
      // Mock payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Update user subscription tier
      const updatedUser = { ...user, subscriptionTier: planName }
      localStorage.setItem('user', JSON.stringify(updatedUser))
      
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    } finally {
      setLoading(false)
    }
  }

  const value = {
    plans,
    currentPlan: user?.subscriptionTier || 'free',
    canAccess,
    upgrade,
    loading
  }

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  )
}