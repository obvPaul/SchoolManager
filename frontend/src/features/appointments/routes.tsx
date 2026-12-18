import { Route } from 'react-router';
import { PlaceholderPage } from '@/layout/PlaceholderPage';

// Platzhalter. Person 5 ersetzt diese Datei durch die echten Seiten.
export const appointmentsRoutes = (
  <Route
    path="/appointments"
    element={
      <PlaceholderPage
        title="Termine"
        icon="calendar"
        text="Hier erscheinen bald alle gebuchten Überprüfungen"
      />
    }
  />
);
