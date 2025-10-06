import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'hsl(223, 40%, 16%)',
            color: 'hsl(210, 40%, 98%)',
            border: '1px solid hsl(223, 20%, 24%)',
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>,
)