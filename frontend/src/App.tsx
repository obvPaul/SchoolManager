import { Navigate, Route, Routes } from 'react-router';
import { appointmentsRoutes } from '@/features/appointments/routes';
import { AuthProvider } from '@/features/auth/AuthProvider';
import { ProtectedRoute } from '@/features/auth/ProtectedRoute';
import { authRoutes } from '@/features/auth/routes';
import { bookingsRoutes } from '@/features/bookings/routes';
import { gradesRoutes } from '@/features/grades/routes';
import { poolsRoutes } from '@/features/pools/routes';
import { subjectsRoutes } from '@/features/subjects/routes';
import { AppLayout } from '@/layout/AppLayout';

// Jeder Bereich trägt seine Routen in features/<feature>/routes.tsx ein, nicht hier.
export function App() {
  return (
    <AuthProvider>
      <Routes>
        {authRoutes}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<Navigate to="/subjects" replace />} />
            {subjectsRoutes}
            {poolsRoutes}
            {bookingsRoutes}
            {appointmentsRoutes}
            {gradesRoutes}
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
}
