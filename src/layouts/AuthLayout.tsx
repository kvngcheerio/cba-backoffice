import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/auth';
import { PHASE_ROUTES, AUTH_LAYOUT_PHASES } from '@/config/auth-flow';

export default function AuthLayout() {
  const phase = useAuthStore((s) => s.phase);
  const location = useLocation();

  // If user is fully authenticated, send to dashboard
  if (phase === 'authenticated' || phase === 'totp_verified' || phase === 'passkey_verified') {
    return <Navigate to="/dashboard" replace />;
  }

  // If phase belongs to auth layout but route doesn't match, redirect to correct route
  if (AUTH_LAYOUT_PHASES.includes(phase)) {
    const correctRoute = PHASE_ROUTES[phase];
    if (location.pathname !== correctRoute) {
      return <Navigate to={correctRoute} replace />;
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted p-4">
      <Outlet />
    </div>
  );
}
