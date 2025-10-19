import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const LoadingScreen = () => (
  <div className="flex min-h-screen items-center justify-center bg-[#F4E9D8]">
    <div className="flex flex-col items-center gap-3 text-[#0C3B2E]">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-[#0C3B2E]/30 border-t-[#0C3B2E]" />
      <p className="text-sm font-medium">Checking your access…</p>
    </div>
  </div>
);

export const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
