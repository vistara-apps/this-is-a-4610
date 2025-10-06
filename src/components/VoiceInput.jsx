import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mic, MicOff, Square } from 'lucide-react'
import toast from 'react-hot-toast'
import { useProjectStore } from '../store/projectStore'

export function VoiceInput({ size = 'default', onTranscript }) {
  const [isListening, setIsListening] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [transcript, setTranscript] = useState('')
  const { generateProject } = useProjectStore()
  
  const recognitionRef = useRef(null)

  const sizes = {
    small: 'w-10 h-10',
    default: 'w-16 h-16',
    large: 'w-24 h-24'
  }

  const iconSizes = {
    small: 'w-4 h-4',
    default: 'w-6 h-6', 
    large: 'w-8 h-8'
  }

  const startListening = async () => {
    try {
      // Check for browser support
      if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        toast.error('Speech recognition not supported in this browser')
        return
      }

      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      
      recognition.continuous = false
      recognition.interimResults = true
      recognition.lang = 'en-US'

      recognition.onstart = () => {
        setIsListening(true)
        toast.success('Listening... Speak your app idea!')
      }

      recognition.onresult = (event) => {
        const current = event.resultIndex
        const transcript = event.results[current][0].transcript
        setTranscript(transcript)
        
        if (onTranscript) {
          onTranscript(transcript)
        }
      }

      recognition.onend = () => {
        setIsListening(false)
        if (transcript.trim()) {
          handleGenerateCode(transcript)
        }
      }

      recognition.onerror = (event) => {
        setIsListening(false)
        toast.error(`Speech recognition error: ${event.error}`)
      }

      recognitionRef.current = recognition
      recognition.start()
    } catch (error) {
      toast.error('Failed to start voice recognition')
      console.error('Speech recognition error:', error)
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    setIsListening(false)
  }

  const handleGenerateCode = async (voiceInput) => {
    setIsProcessing(true)
    try {
      await generateProject(voiceInput)
      toast.success('App generated successfully!')
      setTranscript('')
    } catch (error) {
      toast.error('Failed to generate app')
      console.error('Code generation error:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleClick = () => {
    if (isListening) {
      stopListening()
    } else if (!isProcessing) {
      startListening()
    }
  }

  if (size === 'large') {
    return (
      <div className="flex flex-col items-center space-y-6">
        <motion.button
          onClick={handleClick}
          disabled={isProcessing}
          className={`${sizes[size]} rounded-full border-2 transition-all duration-300 relative overflow-hidden ${
            isListening 
              ? 'bg-error border-error text-white shadow-glow' 
              : isProcessing
              ? 'bg-warning/20 border-warning text-warning cursor-not-allowed'
              : 'bg-primary border-primary text-white hover:bg-primaryHover hover:shadow-glow'
          }`}
          whileHover={!isProcessing ? { scale: 1.05 } : {}}
          whileTap={!isProcessing ? { scale: 0.95 } : {}}
        >
          {isProcessing ? (
            <div className="w-8 h-8 border-2 border-warning border-t-transparent rounded-full animate-spin" />
          ) : isListening ? (
            <Square className={iconSizes[size]} />
          ) : (
            <Mic className={iconSizes[size]} />
          )}
          
          {isListening && (
            <motion.div
              className="absolute inset-0 bg-error/20 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
          )}
        </motion.button>

        <div className="text-center max-w-md">
          <h3 className="text-lg font-semibold text-text mb-2">
            {isProcessing ? 'AI is generating code...' : 
             isListening ? 'Listening...' : 'Say your idea'}
          </h3>
          <p className="text-textMuted text-sm">
            {isProcessing ? 'Creating components and adding explanations' :
             isListening ? 'Speak clearly and describe your app' :
             'Click the microphone and tell us what you want to build'}
          </p>
        </div>

        {transcript && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface border border-border rounded-lg p-4 max-w-md"
          >
            <p className="text-sm text-textMuted mb-1">You said:</p>
            <p className="text-text">{transcript}</p>
          </motion.div>
        )}

        {isListening && (
          <div className="flex items-center space-x-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1 h-8 bg-primary rounded-full"
                animate={{ scaleY: [1, 2, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 1,
                  delay: i * 0.2
                }}
              />
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <motion.button
      onClick={handleClick}
      disabled={isProcessing}
      className={`${sizes[size]} rounded-full border-2 transition-all duration-300 relative overflow-hidden ${
        isListening 
          ? 'bg-error border-error text-white' 
          : isProcessing
          ? 'bg-warning/20 border-warning text-warning cursor-not-allowed'
          : 'bg-primary border-primary text-white hover:bg-primaryHover'
      }`}
      whileHover={!isProcessing ? { scale: 1.05 } : {}}
      whileTap={!isProcessing ? { scale: 0.95 } : {}}
      title={isListening ? 'Stop listening' : 'Start voice input'}
    >
      {isProcessing ? (
        <div className="w-4 h-4 border-2 border-warning border-t-transparent rounded-full animate-spin" />
      ) : isListening ? (
        <Square className={iconSizes[size]} />
      ) : (
        <Mic className={iconSizes[size]} />
      )}
      
      {isListening && (
        <motion.div
          className="absolute inset-0 bg-error/20 rounded-full"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
      )}
    </motion.button>
  )
}