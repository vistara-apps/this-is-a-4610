import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Rocket, Globe, Check, Copy, QrCode } from 'lucide-react'
import toast from 'react-hot-toast'

export function DeployButton({ variant = 'primary' }) {
  const [deploymentStatus, setDeploymentStatus] = useState('idle') // idle, deploying, deployed
  const [deployedUrl, setDeployedUrl] = useState('')

  const variants = {
    primary: 'bg-primary hover:bg-primaryHover text-white shadow-glow',
    loading: 'bg-warning/20 text-warning cursor-not-allowed',
    success: 'bg-success text-white'
  }

  const handleDeploy = async () => {
    if (deploymentStatus === 'deploying') return

    setDeploymentStatus('deploying')
    toast.loading('Deploying your app...')

    try {
      // Simulate deployment process
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Generate mock deployed URL
      const appName = 'taskflow-pro'
      const randomId = Math.random().toString(36).substring(7)
      const url = `https://${appName}-${randomId}.vercel.app`
      
      setDeployedUrl(url)
      setDeploymentStatus('deployed')
      
      toast.dismiss()
      toast.success('App deployed successfully!')
      
    } catch (error) {
      setDeploymentStatus('idle')
      toast.dismiss()
      toast.error('Deployment failed. Please try again.')
    }
  }

  const copyUrl = () => {
    navigator.clipboard.writeText(deployedUrl)
    toast.success('URL copied to clipboard!')
  }

  const generateQRCode = () => {
    // In a real app, this would generate a QR code
    toast.success('QR code generated!')
  }

  if (deploymentStatus === 'deployed') {
    return (
      <div className="flex flex-col space-y-3">
        <div className="flex items-center space-x-2">
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${variants.success} hover-lift`}
          >
            <span className="flex items-center space-x-2">
              <Check className="w-4 h-4" />
              <span>Live</span>
            </span>
          </motion.button>
          
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <button
              onClick={copyUrl}
              className="p-2 text-textMuted hover:text-text transition-colors"
              title="Copy URL"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={generateQRCode}
              className="p-2 text-textMuted hover:text-text transition-colors"
              title="Generate QR Code"
            >
              <QrCode className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-success/10 border border-success/30 rounded-lg p-3"
        >
          <div className="flex items-center space-x-2 mb-2">
            <Globe className="w-4 h-4 text-success" />
            <span className="text-sm font-medium text-text">Your app is live!</span>
          </div>
          <a
            href={deployedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:text-primaryHover underline break-all"
          >
            {deployedUrl}
          </a>
          <p className="text-xs text-textMuted mt-2">
            Share this URL to collect feedback from users
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <motion.button
      onClick={handleDeploy}
      disabled={deploymentStatus === 'deploying'}
      className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all hover-lift ${
        deploymentStatus === 'deploying' ? variants.loading : variants.primary
      }`}
      whileHover={deploymentStatus === 'idle' ? { scale: 1.02 } : {}}
      whileTap={deploymentStatus === 'idle' ? { scale: 0.98 } : {}}
    >
      <span className="flex items-center space-x-2">
        {deploymentStatus === 'deploying' ? (
          <>
            <div className="w-4 h-4 border-2 border-warning border-t-transparent rounded-full animate-spin" />
            <span>Deploying...</span>
          </>
        ) : (
          <>
            <Rocket className="w-4 h-4" />
            <span>Deploy Live</span>
          </>
        )}
      </span>
    </motion.button>
  )
}