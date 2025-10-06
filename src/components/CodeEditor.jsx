import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Eye, EyeOff, FileText } from 'lucide-react'
import toast from 'react-hot-toast'

export function CodeEditor({ code, variant = 'clean' }) {
  const [showExplanations, setShowExplanations] = useState(variant === 'withExplanations')
  const [selectedBlock, setSelectedBlock] = useState(null)

  // Mock code structure with explanations
  const codeBlocks = [
    {
      id: 'html',
      title: 'HTML Structure',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TaskFlow Pro</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="app">
        <header class="header">
            <h1>TaskFlow Pro</h1>
            <button id="theme-toggle">🌙</button>
        </header>
        
        <main class="main">
            <div class="input-section">
                <input type="text" id="task-input" placeholder="Add a new task...">
                <select id="priority-select">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
                <button id="add-task">Add Task</button>
            </div>
            
            <div class="task-list" id="task-list">
                <!-- Tasks will be dynamically added here -->
            </div>
        </main>
    </div>
    
    <script src="script.js"></script>
</body>
</html>`,
      explanation: 'This creates the basic HTML structure for our todo app. We have a header with the app title and theme toggle, an input section for adding tasks with priority levels, and a container for the task list.'
    },
    {
      id: 'css',
      title: 'CSS Styles',
      language: 'css',
      content: `:root {
    --bg-color: #ffffff;
    --text-color: #333333;
    --surface-color: #f5f5f5;
    --border-color: #e0e0e0;
    --primary-color: #6366f1;
    --high-priority: #ef4444;
    --medium-priority: #f59e0b;
    --low-priority: #10b981;
}

.dark {
    --bg-color: #1a1a2e;
    --text-color: #ffffff;
    --surface-color: #16213e;
    --border-color: #0f172a;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: var(--bg-color);
    color: var(--text-color);
    transition: all 0.3s ease;
}

.app {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 0;
    border-bottom: 2px solid var(--border-color);
}

.input-section {
    display: flex;
    gap: 10px;
    margin: 20px 0;
    flex-wrap: wrap;
}

.task-item {
    background: var(--surface-color);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    padding: 15px;
    margin: 10px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.priority-high { border-left: 4px solid var(--high-priority); }
.priority-medium { border-left: 4px solid var(--medium-priority); }
.priority-low { border-left: 4px solid var(--low-priority); }`,
      explanation: 'CSS variables enable easy theme switching between light and dark modes. The design uses modern flexbox layouts and includes priority color coding with border accents.'
    },
    {
      id: 'js',
      title: 'JavaScript Logic',
      language: 'javascript',
      content: `class TaskManager {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        this.isDarkMode = localStorage.getItem('darkMode') === 'true';
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.applyTheme();
        this.renderTasks();
    }
    
    setupEventListeners() {
        document.getElementById('add-task').addEventListener('click', () => this.addTask());
        document.getElementById('task-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });
        document.getElementById('theme-toggle').addEventListener('click', () => this.toggleTheme());
    }
    
    addTask() {
        const input = document.getElementById('task-input');
        const priority = document.getElementById('priority-select').value;
        const text = input.value.trim();
        
        if (!text) return;
        
        const task = {
            id: Date.now(),
            text: text,
            priority: priority,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.tasks.push(task);
        this.saveTasks();
        this.renderTasks();
        input.value = '';
    }
    
    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.renderTasks();
        }
    }
    
    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.renderTasks();
    }
    
    renderTasks() {
        const container = document.getElementById('task-list');
        container.innerHTML = '';
        
        // Sort by priority and completion status
        const sortedTasks = this.tasks.sort((a, b) => {
            if (a.completed !== b.completed) return a.completed - b.completed;
            const priorityOrder = { high: 3, medium: 2, low: 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });
        
        sortedTasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            container.appendChild(taskElement);
        });
    }
    
    createTaskElement(task) {
        const div = document.createElement('div');
        div.className = \`task-item priority-\${task.priority} \${task.completed ? 'completed' : ''}\`;
        
        div.innerHTML = \`
            <div class="task-content">
                <input type="checkbox" \${task.completed ? 'checked' : ''} 
                       onchange="taskManager.toggleTask(\${task.id})">
                <span class="task-text">\${task.text}</span>
                <span class="priority-badge">\${task.priority}</span>
            </div>
            <button onclick="taskManager.deleteTask(\${task.id})" class="delete-btn">❌</button>
        \`;
        
        return div;
    }
    
    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        localStorage.setItem('darkMode', this.isDarkMode);
        this.applyTheme();
    }
    
    applyTheme() {
        document.body.classList.toggle('dark', this.isDarkMode);
        document.getElementById('theme-toggle').textContent = this.isDarkMode ? '☀️' : '🌙';
    }
    
    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
}

// Initialize the app
const taskManager = new TaskManager();`,
      explanation: 'The TaskManager class handles all app functionality including CRUD operations, local storage persistence, theme switching, and dynamic rendering. Tasks are sorted by priority and completion status for better UX.'
    }
  ]

  const copyToClipboard = (content) => {
    navigator.clipboard.writeText(content)
    toast.success('Code copied to clipboard!')
  }

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-3 border-b border-border">
        <div className="flex items-center space-x-2">
          <FileText className="w-4 h-4 text-textMuted" />
          <span className="text-sm font-medium text-text">Generated Code</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowExplanations(!showExplanations)}
            className={`p-2 rounded ${showExplanations ? 'bg-primary text-white' : 'text-textMuted hover:text-text'}`}
            title="Toggle explanations"
          >
            {showExplanations ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Code Content */}
      <div className="flex-1 overflow-auto">
        {codeBlocks.map((block, index) => (
          <motion.div
            key={block.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="border-b border-border last:border-b-0"
          >
            {/* Code Block Header */}
            <div className="flex items-center justify-between p-3 bg-surface/50">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-text">{block.title}</span>
                <span className="text-xs px-2 py-1 bg-textMuted/20 text-textMuted rounded">
                  {block.language}
                </span>
              </div>
              <button
                onClick={() => copyToClipboard(block.content)}
                className="p-1 text-textMuted hover:text-text transition-colors"
                title="Copy code"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>

            {/* Code Content */}
            <div className="relative">
              <pre className="p-4 text-sm font-mono text-text bg-bg/50 overflow-x-auto">
                <code>{block.content}</code>
              </pre>
              
              {/* Explanation Overlay */}
              {showExplanations && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="absolute top-4 right-4 max-w-xs"
                >
                  <div className="bg-primary/10 border border-primary/30 rounded-lg p-3 backdrop-blur-sm">
                    <p className="text-xs text-text leading-relaxed">
                      {block.explanation}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Code Explanation Panel */}
      {showExplanations && selectedBlock && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="border-t border-border bg-surface/30 p-4"
        >
          <h4 className="text-sm font-semibold text-text mb-2">Code Explanation</h4>
          <p className="text-sm text-textMuted leading-relaxed">
            {codeBlocks.find(b => b.id === selectedBlock)?.explanation}
          </p>
        </motion.div>
      )}
    </div>
  )
}