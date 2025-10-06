import React from 'react'
import { motion } from 'framer-motion'
import { Navigation } from './Navigation'

export function AppShell({ children, variant = 'default' }) {
  const variants = {
    default: 'gradient-bg',
    glass: 'glass-effect'
  }

  return (
    <div className={`min-h-screen ${variants[variant]}`}>
      <Navigation />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        {children}
      </motion.main>
    </div>
  )
}