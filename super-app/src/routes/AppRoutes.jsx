import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import Register from '../pages/Register'
import Categories from '../pages/Categories'
import Dashboard from '../pages/Dashboard'
import Movies from '../pages/Movies'

function RequireUser({ children }) {
  const user = useStore((s) => s.user)
  if (!user) return <Navigate to="/" replace />
  return children
}

function RequireCategories({ children }) {
  const user = useStore((s) => s.user)
  const categories = useStore((s) => s.categories)
  if (!user) return <Navigate to="/" replace />
  if (!categories.length) return <Navigate to="/categories" replace />
  return children
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route
        path="/categories"
        element={
          <RequireUser>
            <Categories />
          </RequireUser>
        }
      />
      <Route
        path="/dashboard"
        element={
          <RequireCategories>
            <Dashboard />
          </RequireCategories>
        }
      />
      <Route
        path="/movies"
        element={
          <RequireCategories>
            <Movies />
          </RequireCategories>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}