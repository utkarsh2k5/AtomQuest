import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Layout } from './components/layout/Layout'
import { AuthProvider, useAuth } from './context/AuthContext'
import { GoalsProvider } from './context/GoalsContext'
import Landing from './pages/Landing'
import Login from './pages/Login'
import EmployeeDashboard from './pages/employee/Dashboard'
import GoalSheet from './pages/employee/GoalSheet'
import CheckIns from './pages/employee/CheckIns'
import ManagerRoutes from './pages/manager'
import AdminRoutes from './pages/admin'
import AnalyticsPage from './pages/analytics'
import { roleDashboardPath } from './utils/helpers'

function RootRedirect() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/landing" replace />
  return <Navigate to={roleDashboardPath(user.role)} replace />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/landing" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route
          path="/employee"
          element={
            <ProtectedRoute roles={['employee']}>
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/goals"
          element={
            <ProtectedRoute roles={['employee']}>
              <GoalSheet />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/checkins"
          element={
            <ProtectedRoute roles={['employee']}>
              <CheckIns />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manager/*"
          element={
            <ProtectedRoute roles={['manager']}>
              <ManagerRoutes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/*"
          element={
            <ProtectedRoute roles={['admin']}>
              <AdminRoutes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute roles={['manager', 'admin']}>
              <AnalyticsPage />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <GoalsProvider>
          <AppRoutes />
        </GoalsProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
