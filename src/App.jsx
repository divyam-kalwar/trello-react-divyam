import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import BoardsPage from './pages/BoardsPage'
import BoardPage from './pages/BoardPage'

const App = () => {
  return (
    <Routes>
      <Route 
        path="/"
        element={<Navigate to="/home" replace />}
      />

      <Route
        path="/home"
        element={<BoardsPage />}
      />

      <Route 
        path="/home/:boardId"
        element={<BoardPage />}
      />

      <Route 
        path="*"
        element={<Navigate to="/home" replace />}
      />
    </Routes>
  )
}

export default App
