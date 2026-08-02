import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

import Login from '../features/auth/pages/Login'
import ProtectedRoute from '../features/auth/routes/ProtectedRoute'
import SiteSelection from '../features/context/pages/SiteSelection'
import { useAppContextStore } from '../features/context/store/appContextStore'
import DashboardLayout from '../features/dashboard/layout/DashboardLayout'
import Dashboard from '../features/dashboard/pages/Dashboard'
import OpdDashboard from '../features/opd/pages/OpdDashboard'
import OpdProcessPage from '../features/opd/pages/OpdProcessPage'
import LabDashboard from '../features/lab/pages/LabDashboard'
import LabProcessPage from '../features/lab/pages/LabProcessPage'
import { useAuthStore } from '../features/auth/store/authStore'
import { appTheme } from './theme'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
})

function AppEntryRedirect() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const { selectedSite, financialYear } = useAppContextStore((state) => ({
    selectedSite: state.selectedSite,
    financialYear: state.financialYear,
  }))

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (!selectedSite || !financialYear) {
    return <Navigate to="/context-selection" replace />
  }

  return <Navigate to="/dashboard" replace />
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={appTheme}>
        <CssBaseline />
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            {/* <Route path="/register" element={<Registration />} /> */}
            <Route path="/" element={<AppEntryRedirect />} />

            <Route
              path="/context-selection"
              element={
                <ProtectedRoute>
                  <SiteSelection />
                </ProtectedRoute>
              }
            />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute requireContext>
                  <DashboardLayout>
                    <Dashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/opd"
              element={
                <ProtectedRoute requireContext>
                  <DashboardLayout title="OPD Management" sidebarVariant="opd">
                    <OpdDashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/opd/:step"
              element={
                <ProtectedRoute requireContext>
                  <DashboardLayout title="OPD Management" sidebarVariant="opd">
                    <OpdProcessPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/lab"
              element={
                <ProtectedRoute requireContext>
                  <DashboardLayout title="Lab Management" sidebarVariant="lab">
                    <LabDashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/lab/:step"
              element={
                <ProtectedRoute requireContext>
                  <DashboardLayout title="Lab Management" sidebarVariant="lab">
                    <LabProcessPage />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<AppEntryRedirect />} />
          </Routes>
        </Router>
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export default App
