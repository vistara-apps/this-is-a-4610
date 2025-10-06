import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import HomePage from './pages/HomePage'
import BuilderPage from './pages/BuilderPage'
import DashboardPage from './pages/DashboardPage'
import { AppShell } from './components/AppShell'

function App() {
  return (
    <div className="min-h-screen gradient-bg">
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/builder" element={<BuilderPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </AppShell>
    </div>
  )
}

export default App