import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { SubscriptionProvider } from './contexts/SubscriptionContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Bots from './pages/Bots'
import Backtesting from './pages/Backtesting'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'
import Auth from './pages/Auth'
import Pricing from './pages/Pricing'

function App() {
  return (
    <AuthProvider>
      <SubscriptionProvider>
        <div className="min-h-screen bg-bg">
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="bots" element={<Bots />} />
              <Route path="backtesting" element={<Backtesting />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </div>
      </SubscriptionProvider>
    </AuthProvider>
  )
}

export default App