import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Smartphone, Monitor, RefreshCw, ExternalLink } from 'lucide-react'

export function LivePreview({ code, variant = 'desktop' }) {
  const [isLoading, setIsLoading] = useState(false)
  const [previewContent, setPreviewContent] = useState('')

  useEffect(() => {
    generatePreview()
  }, [code])

  const generatePreview = () => {
    setIsLoading(true)
    
    // Simulate preview generation
    setTimeout(() => {
      setPreviewContent(getTaskFlowPreview())
      setIsLoading(false)
    }, 1000)
  }

  const getTaskFlowPreview = () => {
    return `
      <div style="
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        min-height: 100vh;
        padding: 20px;
        color: white;
      ">
        <div style="
          max-width: 800px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 30px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        ">
          <header style="
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.2);
          ">
            <h1 style="
              font-size: 2.5rem;
              font-weight: bold;
              margin: 0;
              background: linear-gradient(45deg, #fff, #f0f0f0);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
            ">TaskFlow Pro</h1>
            <button style="
              background: rgba(255, 255, 255, 0.2);
              border: none;
              border-radius: 50%;
              width: 48px;
              height: 48px;
              font-size: 1.5rem;
              cursor: pointer;
              transition: all 0.3s ease;
            " onmouseover="this.style.background='rgba(255, 255, 255, 0.3)'" onmouseout="this.style.background='rgba(255, 255, 255, 0.2)'">🌙</button>
          </header>
          
          <div style="
            display: flex;
            gap: 12px;
            margin-bottom: 30px;
            flex-wrap: wrap;
          ">
            <input type="text" placeholder="Add a new task..." style="
              flex: 1;
              min-width: 200px;
              padding: 12px 16px;
              border: none;
              border-radius: 12px;
              background: rgba(255, 255, 255, 0.2);
              color: white;
              font-size: 16px;
              outline: none;
            " />
            <select style="
              padding: 12px 16px;
              border: none;
              border-radius: 12px;
              background: rgba(255, 255, 255, 0.2);
              color: white;
              font-size: 16px;
              outline: none;
            ">
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
            <button style="
              padding: 12px 24px;
              border: none;
              border-radius: 12px;
              background: linear-gradient(45deg, #667eea, #764ba2);
              color: white;
              font-weight: 600;
              cursor: pointer;
              transition: all 0.3s ease;
              box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
            " onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">Add Task</button>
          </div>
          
          <div style="space-y: 12px;">
            <!-- Sample High Priority Task -->
            <div style="
              background: rgba(255, 255, 255, 0.1);
              border-left: 4px solid #ef4444;
              border-radius: 12px;
              padding: 20px;
              margin-bottom: 12px;
              display: flex;
              justify-content: space-between;
              align-items: center;
              transition: all 0.3s ease;
            " onmouseover="this.style.background='rgba(255, 255, 255, 0.15)'" onmouseout="this.style.background='rgba(255, 255, 255, 0.1)'">
              <div style="display: flex; align-items: center; gap: 12px;">
                <input type="checkbox" style="width: 20px; height: 20px;" />
                <span style="font-size: 16px;">Complete the landing page design</span>
                <span style="
                  background: #ef4444;
                  color: white;
                  padding: 4px 8px;
                  border-radius: 6px;
                  font-size: 12px;
                  font-weight: 600;
                ">HIGH</span>
              </div>
              <button style="
                background: rgba(255, 255, 255, 0.2);
                border: none;
                border-radius: 8px;
                padding: 8px;
                cursor: pointer;
                font-size: 14px;
              ">❌</button>
            </div>
            
            <!-- Sample Medium Priority Task -->
            <div style="
              background: rgba(255, 255, 255, 0.1);
              border-left: 4px solid #f59e0b;
              border-radius: 12px;
              padding: 20px;
              margin-bottom: 12px;
              display: flex;
              justify-content: space-between;
              align-items: center;
              transition: all 0.3s ease;
            " onmouseover="this.style.background='rgba(255, 255, 255, 0.15)'" onmouseout="this.style.background='rgba(255, 255, 255, 0.1)'">
              <div style="display: flex; align-items: center; gap: 12px;">
                <input type="checkbox" style="width: 20px; height: 20px;" />
                <span style="font-size: 16px;">Review project documentation</span>
                <span style="
                  background: #f59e0b;
                  color: white;
                  padding: 4px 8px;
                  border-radius: 6px;
                  font-size: 12px;
                  font-weight: 600;
                ">MEDIUM</span>
              </div>
              <button style="
                background: rgba(255, 255, 255, 0.2);
                border: none;
                border-radius: 8px;
                padding: 8px;
                cursor: pointer;
                font-size: 14px;
              ">❌</button>
            </div>
            
            <!-- Sample Low Priority Task -->
            <div style="
              background: rgba(255, 255, 255, 0.1);
              border-left: 4px solid #10b981;
              border-radius: 12px;
              padding: 20px;
              margin-bottom: 12px;
              display: flex;
              justify-content: space-between;
              align-items: center;
              transition: all 0.3s ease;
              opacity: 0.7;
              text-decoration: line-through;
            ">
              <div style="display: flex; align-items: center; gap: 12px;">
                <input type="checkbox" checked style="width: 20px; height: 20px;" />
                <span style="font-size: 16px;">Organize project files</span>
                <span style="
                  background: #10b981;
                  color: white;
                  padding: 4px 8px;
                  border-radius: 6px;
                  font-size: 12px;
                  font-weight: 600;
                ">LOW</span>
              </div>
              <button style="
                background: rgba(255, 255, 255, 0.2);
                border: none;
                border-radius: 8px;
                padding: 8px;
                cursor: pointer;
                font-size: 14px;
              ">❌</button>
            </div>
          </div>
        </div>
      </div>
    `
  }

  const refreshPreview = () => {
    generatePreview()
  }

  const openInNewTab = () => {
    const newWindow = window.open('', '_blank')
    newWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>TaskFlow Pro - Live Preview</title>
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0;">
          ${previewContent}
        </body>
      </html>
    `)
    newWindow.document.close()
  }

  return (
    <div className="h-full flex flex-col">
      {/* Preview Toolbar */}
      <div className="flex items-center justify-between p-3 border-b border-border">
        <div className="flex items-center space-x-2">
          {variant === 'mobile' ? (
            <Smartphone className="w-4 h-4 text-textMuted" />
          ) : (
            <Monitor className="w-4 h-4 text-textMuted" />
          )}
          <span className="text-sm font-medium text-text">
            Live Preview ({variant})
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={refreshPreview}
            className="p-2 text-textMuted hover:text-text transition-colors"
            title="Refresh preview"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={openInNewTab}
            className="p-2 text-textMuted hover:text-text transition-colors"
            title="Open in new tab"
          >
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Preview Content */}
      <div className="flex-1 bg-white relative overflow-hidden">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-surface/50">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
              <p className="text-sm text-textMuted">Generating preview...</p>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`h-full ${variant === 'mobile' ? 'max-w-sm mx-auto' : 'w-full'}`}
          >
            <iframe
              srcDoc={previewContent}
              className="w-full h-full border-0"
              title="Live Preview"
              sandbox="allow-scripts allow-same-origin"
            />
          </motion.div>
        )}
      </div>

      {/* Preview Info */}
      <div className="p-3 bg-surface/30 border-t border-border">
        <p className="text-xs text-textMuted text-center">
          Live preview updates automatically as you modify the code
        </p>
      </div>
    </div>
  )
}