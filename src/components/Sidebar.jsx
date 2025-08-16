import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  BarChart3, 
  Bot, 
  TrendingUp, 
  Settings, 
  TestTube,
  Activity
} from 'lucide-react'

const Sidebar = () => {
  const navigation = [
    { name: 'Dashboard', href: '/', icon: BarChart3 },
    { name: 'Bots', href: '/bots', icon: Bot },
    { name: 'Analytics', href: '/analytics', icon: TrendingUp },
    { name: 'Backtesting', href: '/backtesting', icon: TestTube },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  return (
    <div className="flex flex-col w-64 bg-surface border-r border-gray-700">
      <div className="flex items-center justify-center h-16 px-4 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <Activity className="h-8 w-8 text-accent" />
          <span className="text-xl font-bold text-text-primary">BotInsight</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors duration-150 ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-gray-700'
              }`
            }
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export default Sidebar