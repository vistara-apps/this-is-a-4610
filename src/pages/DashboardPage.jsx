import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Globe, Code, Calendar, ExternalLink } from 'lucide-react'
import { useProjectStore } from '../store/projectStore'

export default function DashboardPage() {
  const { projects } = useProjectStore()

  const mockProjects = [
    {
      id: '1',
      name: 'TaskFlow Pro',
      voiceInput: 'Build a to-do list with priorities and dark mode',
      liveUrl: 'https://taskflow-pro.vercel.app',
      deploymentStatus: 'deployed',
      createdAt: new Date('2024-01-15'),
      lastModified: new Date('2024-01-16')
    },
    {
      id: '2', 
      name: 'Weather Dashboard',
      voiceInput: 'Create a weather app with 5-day forecast',
      liveUrl: null,
      deploymentStatus: 'draft',
      createdAt: new Date('2024-01-14'),
      lastModified: new Date('2024-01-14')
    },
    {
      id: '3',
      name: 'Recipe Finder',
      voiceInput: 'Build a recipe search app with ingredients filter',
      liveUrl: 'https://recipe-finder.vercel.app',
      deploymentStatus: 'deployed',
      createdAt: new Date('2024-01-10'),
      lastModified: new Date('2024-01-12')
    }
  ]

  const displayProjects = projects.length > 0 ? projects : mockProjects

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-text mb-2">My Projects</h1>
            <p className="text-textMuted">
              Manage your voice-generated apps and deploy updates
            </p>
          </div>
          
          <Link
            to="/builder"
            className="mt-4 sm:mt-0 inline-flex items-center space-x-2 px-6 py-3 bg-primary hover:bg-primaryHover text-white rounded-xl font-semibold transition-all hover:shadow-glow hover-lift"
          >
            <Plus className="w-5 h-5" />
            <span>New Project</span>
          </Link>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8"
        >
          <div className="bg-surface border border-border rounded-xl p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text">{displayProjects.length}</p>
                <p className="text-textMuted text-sm">Total Projects</p>
              </div>
            </div>
          </div>
          
          <div className="bg-surface border border-border rounded-xl p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-success/20 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text">
                  {displayProjects.filter(p => p.deploymentStatus === 'deployed').length}
                </p>
                <p className="text-textMuted text-sm">Live Apps</p>
              </div>
            </div>
          </div>
          
          <div className="bg-surface border border-border rounded-xl p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text">3</p>
                <p className="text-textMuted text-sm">Generations Left</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {displayProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-surface border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover-lift"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-text">{project.name}</h3>
                <div className={`px-2 py-1 rounded-full text-xs ${
                  project.deploymentStatus === 'deployed' 
                    ? 'bg-success/20 text-success' 
                    : 'bg-warning/20 text-warning'
                }`}>
                  {project.deploymentStatus === 'deployed' ? 'Live' : 'Draft'}
                </div>
              </div>
              
              <p className="text-textMuted text-sm mb-4 line-clamp-2">
                "{project.voiceInput}"
              </p>
              
              <div className="flex items-center justify-between text-xs text-textMuted mb-4">
                <span>Created {project.createdAt.toLocaleDateString()}</span>
                <span>Modified {project.lastModified.toLocaleDateString()}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Link
                  to="/builder"
                  className="flex-1 px-3 py-2 bg-primary/20 text-primary text-center rounded-lg hover:bg-primary/30 transition-colors text-sm font-medium"
                >
                  Edit
                </Link>
                
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 border border-border text-textMuted hover:text-text hover:border-primary rounded-lg transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {displayProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 bg-surface border border-border rounded-full flex items-center justify-center mx-auto mb-4">
              <Code className="w-8 h-8 text-textMuted" />
            </div>
            <h3 className="text-xl font-semibold text-text mb-2">No projects yet</h3>
            <p className="text-textMuted mb-6">Start by speaking your first app idea</p>
            <Link
              to="/builder"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-primary hover:bg-primaryHover text-white rounded-xl font-semibold transition-all hover:shadow-glow"
            >
              <Plus className="w-5 h-5" />
              <span>Create Your First App</span>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  )
}