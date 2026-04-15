import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ExamplePage from './pages/ExamplePage.tsx'
import HomePage from './pages/HomePage.tsx'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/example" element={<ExamplePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}