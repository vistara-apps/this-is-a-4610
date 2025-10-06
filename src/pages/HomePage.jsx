import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mic, Code, Zap, Globe, CreditCard, Download } from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: Mic,
      title: 'Voice-to-Code Generation',
      description: 'Speak your app idea and watch it transform into clean, modular code in under 10 seconds.',
      highlight: 'Zero setup required'
    },
    {
      icon: Code,
      title: 'Live Preview with Explanations',
      description: 'Split-screen interface with AI-powered code annotations in plain English.',
      highlight: 'Learn as you build'
    },
    {
      icon: Globe,
      title: 'One-Click Deploy',
      description: 'Push your app to a live public URL instantly. Share with users or investors in seconds.',
      highlight: 'Real URL in 30 seconds'
    },
    {
      icon: CreditCard,
      title: '60-Second Payment Integration',
      description: 'Add Stripe checkout to your app with a single voice command. Start earning immediately.',
      highlight: 'Revenue-ready instantly'
    },
    {
      icon: Download,
      title: 'Code Export & Ownership',
      description: 'Download your complete codebase. 100% ownership, no vendor lock-in.',
      highlight: 'Your code, your way'
    },
    {
      icon: Zap,
      title: 'Voice Iteration Mode',
      description: 'Say "make the buttons blue" and watch changes happen in real-time.',
      highlight: 'Natural language edits'
    }
  ]

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="text-text">Speak your app,</span>
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                ship it live
              </span>
              <br />
              <span className="text-text">in 60 seconds</span>
            </h1>
            
            <p className="text-xl text-textMuted max-w-3xl mx-auto mb-10">
              Transform spoken app ideas into live, deployable web applications with instant validation, 
              code explanation, and payment integration—no code, no setup, just magic.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/builder"
                className="group px-8 py-4 bg-primary hover:bg-primaryHover text-white rounded-xl font-semibold text-lg transition-all hover:shadow-glow hover-lift"
              >
                <span className="flex items-center space-x-2">
                  <Mic className="w-5 h-5" />
                  <span>Try Free Now</span>
                </span>
              </Link>
              
              <button className="px-8 py-4 border border-border hover:border-primary text-text hover:text-primary rounded-xl font-semibold text-lg transition-all hover-lift">
                Watch Demo
              </button>
            </div>

            <p className="text-sm text-textMuted mt-4">
              Free tier: 3 generations • No credit card required
            </p>
          </motion.div>
        </div>

        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-5xl font-bold text-text mb-4">
              From idea to live app in minutes
            </h2>
            <p className="text-xl text-textMuted max-w-2xl mx-auto">
              Everything you need to validate, build, and ship your next big idea
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-surface border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover-lift"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-text">{feature.title}</h3>
                </div>
                
                <p className="text-textMuted mb-3">{feature.description}</p>
                
                <div className="inline-flex items-center px-3 py-1 bg-accent/20 text-accent text-sm rounded-full">
                  {feature.highlight}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-5xl font-bold text-text mb-6">
              Ready to build your next big idea?
            </h2>
            <p className="text-xl text-textMuted mb-10">
              Join thousands of makers who've shipped their MVPs in minutes, not months.
            </p>
            
            <Link
              to="/builder"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-primary hover:bg-primaryHover text-white rounded-xl font-semibold text-lg transition-all hover:shadow-glow hover-lift"
            >
              <Mic className="w-5 h-5" />
              <span>Start Building Now</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}