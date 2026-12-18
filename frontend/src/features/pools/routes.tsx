import { Route } from 'react-router';
import { PlaceholderPage } from '@/layout/PlaceholderPage';

// Platzhalter. Person 3 ersetzt diese Datei durch die echten Seiten.
export const poolsRoutes = (
  <Route
    path="/pools/:id"
    element={
      <PlaceholderPage
        title="Themenpool"
        icon="list"
        text="Hier erscheinen bald Unterlagen und Termine zur Überprüfung"
      />
    }
  />
);
