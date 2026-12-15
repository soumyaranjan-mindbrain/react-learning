// Safety helper from React that checks for mistakes
import { StrictMode } from 'react'

// Connects React to the browser webpage
import { createRoot } from 'react-dom/client'

// Loads global CSS for the whole page
import './index.css'

// Imports our main App component
import App from './App.jsx'

// Finds <div id="root"> in index.html and draws <App /> inside it
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
