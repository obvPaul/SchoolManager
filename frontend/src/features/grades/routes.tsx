import { Route } from 'react-router';
import { PlaceholderPage } from '@/layout/PlaceholderPage';

// Platzhalter. Person 6 ersetzt diese Datei durch die echten Seiten.
export const gradesRoutes = (
  <Route
    path="/grades"
    element={
      <PlaceholderPage
        title="Noten"
        icon="grade"
        text="Hier erscheinen bald Prüfungs- und Mitarbeitsnoten"
      />
    }
  />
);
