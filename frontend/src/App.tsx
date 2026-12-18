import { Route, Routes } from 'react-router';
import { AuthProvider } from '@/features/auth/AuthProvider';
import { ProtectedRoute } from '@/features/auth/ProtectedRoute';
import { authRoutes } from '@/features/auth/routes';

export function App() {
  return (
    <AuthProvider>
      <Routes>
        {authRoutes}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<h1>SchoolManager</h1>} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
