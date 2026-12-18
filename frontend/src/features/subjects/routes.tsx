import { Route } from 'react-router';
import { PlaceholderPage } from '@/layout/PlaceholderPage';

// Platzhalter. Person 2 ersetzt diese Datei durch die echten Seiten.
export const subjectsRoutes = (
  <>
    <Route
      path="/subjects"
      element={
        <PlaceholderPage title="Fächer" icon="book" text="Hier erscheinen bald Ihre Fächer" />
      }
    />
    <Route
      path="/subjects/:id"
      element={
        <PlaceholderPage title="Fach" icon="book" text="Hier erscheinen bald die Themenpools" />
      }
    />
  </>
);
