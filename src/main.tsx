import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { tryConfigureAmplify } from './lib/amplifyConfig'

// Configure Amplify only when backend outputs are present (injected by CI).
// In demo/local mode this is a no-op — the app runs entirely on localStorage.
tryConfigureAmplify()

const rootEl = document.getElementById('root')
if (!rootEl) throw new Error('Could not find #root element in index.html')

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
