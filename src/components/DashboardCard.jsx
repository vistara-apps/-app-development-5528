import React from 'react'
import { motion } from 'framer-motion'

const DashboardCard = ({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  variant = 'default',
  children 
}) => {
  const isPositive = change?.includes('+')
  const isNegative = change?.includes('-')
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`card ${variant === 'highlight' ? 'border-accent' : ''}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-text-secondary mb-1">{title}</p>
          <p className="text-2xl font-bold text-text-primary">{value}</p>
          {change && (
            <p className={`text-sm mt-1 ${
              isPositive ? 'text-green-400' : 
              isNegative ? 'text-red-400' : 
              'text-text-secondary'
            }`}>
              {change}
            </p>
          )}
        </div>
        {Icon && (
          <div className="ml-4">
            <Icon className="h-8 w-8 text-accent" />
          </div>
        )}
      </div>
      {children}
    </motion.div>
  )
}

export default DashboardCard