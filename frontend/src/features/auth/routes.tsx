import { Route } from 'react-router';
import { LoginPage } from './LoginPage';
import { RolePage } from './RolePage';

export const authRoutes = (
  <>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/role" element={<RolePage />} />
  </>
);
