import { create } from 'zustand'
import OpenAI from 'openai'

// Initialize OpenAI with environment variables or demo mode
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const useProjectStore = create((set, get) => ({
  // State
  projects: [],
  currentProject: null,
  isGenerating: false,
  generationsRemaining: 3,

  // Actions
  generateProject: async (voiceInput) => {
    set({ isGenerating: true })
    
    try {
      // In demo mode, use mock generation
      if (!import.meta.env.VITE_OPENAI_API_KEY) {
        await mockCodeGeneration(voiceInput)
      } else {
        await realCodeGeneration(voiceInput)
      }
    } catch (error) {
      console.error('Code generation failed:', error)
      throw error
    } finally {
      set({ isGenerating: false })
    }

    // Mock code generation for demo
    async function mockCodeGeneration(input) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      const project = {
        id: Date.now().toString(),
        name: generateProjectName(input),
        voiceInput: input,
        generatedCode: getMockCode(input),
        liveUrl: null,
        deploymentStatus: 'draft',
        paymentConfigured: false,
        createdAt: new Date(),
        lastModified: new Date()
      }

      set(state => ({
        currentProject: project,
        projects: [...state.projects, project],
        generationsRemaining: Math.max(0, state.generationsRemaining - 1)
      }))
    }

    // Real OpenAI code generation
    async function realCodeGeneration(input) {
      const prompt = `Generate a complete, modern web application based on this description: "${input}"

      Requirements:
      - Create clean, modular HTML, CSS, and JavaScript
      - Use modern best practices and responsive design
      - Include dark mode support if mentioned
      - Add proper error handling and accessibility
      - Make it visually appealing with animations
      - Include comments explaining key functionality
      
      Return the code as a JSON object with html, css, and js properties.`

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are an expert web developer who creates beautiful, functional web applications. Always return valid JSON with html, css, and js properties."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 4000
      })

      const generatedCode = JSON.parse(completion.choices[0].message.content)
      
      const project = {
        id: Date.now().toString(),
        name: generateProjectName(input),
        voiceInput: input,
        generatedCode,
        liveUrl: null,
        deploymentStatus: 'draft',
        paymentConfigured: false,
        createdAt: new Date(),
        lastModified: new Date()
      }

      set(state => ({
        currentProject: project,
        projects: [...state.projects, project],
        generationsRemaining: Math.max(0, state.generationsRemaining - 1)
      }))
    }
  },

  updateProject: (projectId, updates) => {
    set(state => ({
      projects: state.projects.map(p => 
        p.id === projectId 
          ? { ...p, ...updates, lastModified: new Date() }
          : p
      ),
      currentProject: state.currentProject?.id === projectId 
        ? { ...state.currentProject, ...updates, lastModified: new Date() }
        : state.currentProject
    }))
  },

  setCurrentProject: (project) => {
    set({ currentProject: project })
  },

  deleteProject: (projectId) => {
    set(state => ({
      projects: state.projects.filter(p => p.id !== projectId),
      currentProject: state.currentProject?.id === projectId ? null : state.currentProject
    }))
  }
}))

// Helper functions
function generateProjectName(input) {
  // Extract key words to generate a project name
  const words = input.toLowerCase().split(' ')
  const keywords = words.filter(word => 
    !['a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'build', 'create', 'make'].includes(word)
  )
  
  if (keywords.length >= 2) {
    return keywords.slice(0, 2).map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join('') + ' Pro'
  }
  
  return 'My App'
}

function getMockCode(input) {
  // Return different code templates based on input keywords
  if (input.toLowerCase().includes('todo') || input.toLowerCase().includes('task')) {
    return {
      html: `<!DOCTYPE html>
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
            
            <div class="task-list" id="task-list"></div>
        </main>
    </div>
    
    <script src="script.js"></script>
</body>
</html>`,
      css: `:root {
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

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: var(--bg-color);
    color: var(--text-color);
    transition: all 0.3s ease;
    margin: 0;
    padding: 0;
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
      js: `class TaskManager {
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
    
    renderTasks() {
        const container = document.getElementById('task-list');
        container.innerHTML = '';
        
        this.tasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            container.appendChild(taskElement);
        });
    }
    
    createTaskElement(task) {
        const div = document.createElement('div');
        div.className = \`task-item priority-\${task.priority}\`;
        
        div.innerHTML = \`
            <div>
                <input type="checkbox" \${task.completed ? 'checked' : ''} 
                       onchange="taskManager.toggleTask(\${task.id})">
                <span>\${task.text}</span>
            </div>
            <button onclick="taskManager.deleteTask(\${task.id})">Delete</button>
        \`;
        
        return div;
    }
}

const taskManager = new TaskManager();`
    }
  }
  
  // Default template for other types of apps
  return {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My App</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="app">
        <h1>Welcome to My App</h1>
        <p>Your app description: ${input}</p>
    </div>
    <script src="script.js"></script>
</body>
</html>`,
    css: `body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
.app { max-width: 800px; margin: 0 auto; }`,
    js: `console.log('App initialized');`
  }
}