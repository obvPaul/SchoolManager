import { Navigate, Outlet } from 'react-router';
import type { Role } from '@shared/auth';
import { EmptyState, Skeleton } from '@/ui';
import { useAuth } from './useAuth';

type ProtectedRouteProps = {
  /** Ohne Angabe reicht es, angemeldet zu sein und eine Rolle gewählt zu haben. */
  role?: Role;
};

/** Schützt alle Unterrouten: ohne Anmeldung zum Login, ohne Rolle zur Rollenwahl. */
export function ProtectedRoute({ role }: ProtectedRouteProps) {
  const auth = useAuth();

  if (auth.loading) return <Skeleton shape="rect" width="100%" height={240} />;
  if (!auth.profile) return <Navigate to="/login" replace />;
  if (!auth.role) return <Navigate to="/role" replace />;
  if (role && auth.role !== role) {
    return (
      <EmptyState
        icon="alert"
        title="Kein Zugriff"
        text={
          role === 'teacher' ? 'Diese Seite ist nur für Lehrer' : 'Diese Seite ist nur für Schüler'
        }
      />
    );
  }
  return <Outlet />;
}
