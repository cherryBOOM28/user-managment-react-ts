import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import UsersPage from './pages/UsersPage'
import UserFormPage from './pages/UserFormPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/users" />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/users/new" element={<UserFormPage />} />
        <Route path="/users/:id/edit" element={<UserFormPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
