import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useAppContextStore } from '../../context/store/appContextStore'

interface ProtectedRouteProps {
  children: React.ReactNode
  requireContext?: boolean
}

export default function ProtectedRoute({
  children,
  requireContext = false,
}: ProtectedRouteProps) {
  const location = useLocation()
  const { isAuthenticated, token } = useAuthStore((state) => ({
    isAuthenticated: state.isAuthenticated,
    token: state.token,
  }))
  const { selectedSite, financialYear } = useAppContextStore((state) => ({
    selectedSite: state.selectedSite,
    financialYear: state.financialYear,
  }))

  if (!isAuthenticated || !token) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (requireContext && (!selectedSite || !financialYear)) {
    return <Navigate to="/context-selection" replace />
  }

  return <>{children}</>
}
