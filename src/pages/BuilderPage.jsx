import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { VoiceInput } from '../components/VoiceInput'
import { CodeEditor } from '../components/CodeEditor'
import { LivePreview } from '../components/LivePreview'
import { DeployButton } from '../components/DeployButton'
import { useProjectStore } from '../store/projectStore'

export default function BuilderPage() {
  const { currentProject, isGenerating } = useProjectStore()
  const [activeTab, setActiveTab] = useState('desktop')

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="border-b border-border bg-surface/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-2xl font-bold text-text">
                {currentProject?.name || 'New Project'}
              </h1>
              <p className="text-textMuted">
                {currentProject?.voiceInput || 'Speak your app idea to get started'}
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <DeployButton />
              <button className="px-4 py-2 border border-border hover:border-primary text-text hover:text-primary rounded-lg transition-all">
                Export Code
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {!currentProject ? (
          /* Getting Started */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <h2 className="text-3xl font-bold text-text mb-6">
              Speak Your App Into Existence
            </h2>
            <p className="text-xl text-textMuted mb-10 max-w-2xl mx-auto">
              Click the microphone and describe your app idea. 
              Watch as AI generates clean, modular code in real-time.
            </p>
            
            <VoiceInput size="large" />
            
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-surface border border-border rounded-lg p-6">
                <div className="text-2xl mb-2">🎤</div>
                <h3 className="font-semibold text-text mb-2">1. Speak Your Idea</h3>
                <p className="text-textMuted text-sm">
                  "Build a to-do list with priorities and dark mode"
                </p>
              </div>
              
              <div className="bg-surface border border-border rounded-lg p-6">
                <div className="text-2xl mb-2">⚡</div>
                <h3 className="font-semibold text-text mb-2">2. AI Generates Code</h3>
                <p className="text-textMuted text-sm">
                  Clean, modular code with explanations in 10 seconds
                </p>
              </div>
              
              <div className="bg-surface border border-border rounded-lg p-6">
                <div className="text-2xl mb-2">🚀</div>
                <h3 className="font-semibold text-text mb-2">3. Deploy Live</h3>
                <p className="text-textMuted text-sm">
                  One-click deploy to shareable URL
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Split Screen Builder */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
            {/* Left Panel - Code Editor */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-surface border border-border rounded-xl overflow-hidden"
            >
              <div className="border-b border-border p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-text">Generated Code</h3>
                  <div className="flex items-center space-x-2">
                    <VoiceInput size="small" />
                    <button className="text-xs px-3 py-1 bg-primary/20 text-primary rounded-full">
                      Explanations ON
                    </button>
                  </div>
                </div>
              </div>
              
              <CodeEditor 
                code={currentProject.generatedCode} 
                variant="withExplanations"
              />
            </motion.div>

            {/* Right Panel - Live Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-surface border border-border rounded-xl overflow-hidden"
            >
              <div className="border-b border-border p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-text">Live Preview</h3>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setActiveTab('mobile')}
                      className={`px-3 py-1 text-xs rounded ${
                        activeTab === 'mobile' 
                          ? 'bg-primary text-white' 
                          : 'bg-surface border border-border text-textMuted'
                      }`}
                    >
                      Mobile
                    </button>
                    <button
                      onClick={() => setActiveTab('desktop')}
                      className={`px-3 py-1 text-xs rounded ${
                        activeTab === 'desktop' 
                          ? 'bg-primary text-white' 
                          : 'bg-surface border border-border text-textMuted'
                      }`}
                    >
                      Desktop
                    </button>
                  </div>
                </div>
              </div>
              
              <LivePreview 
                code={currentProject.generatedCode}
                variant={activeTab}
              />
            </motion.div>
          </div>
        )}

        {/* Loading State */}
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-bg/80 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <div className="bg-surface border border-border rounded-xl p-8 text-center max-w-md mx-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
              <h3 className="text-lg font-semibold text-text mb-2">
                Creating your app...
              </h3>
              <div className="space-y-2 text-textMuted text-sm">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <span>Analyzing your idea</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <span>Generating components</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  <span>Adding explanations</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}