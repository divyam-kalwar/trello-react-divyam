import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import { ConfigProvider } from 'antd'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ConfigProvider theme={{ token: { fontFamily: 'Arial, Helvetica, sans-serif' } }}>
        <App />
      </ConfigProvider>
    </BrowserRouter>
  </StrictMode>,
)
