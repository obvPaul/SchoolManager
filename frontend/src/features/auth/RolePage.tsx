import { useState } from 'react';
import { Navigate } from 'react-router';
import type { Role } from '@shared/auth';
import { ApiError } from '@/lib/api';
import { Button, Card, Logo, Notice } from '@/ui';
import { useAuth } from './useAuth';
import './auth.css';

const choices: Array<{ role: Role; title: string; text: string; action: string }> = [
  {
    role: 'teacher',
    title: 'Lehrer',
    text: 'Themenpools mit Unterlagen anlegen, Noten vergeben und gebuchte Termine verwalten.',
    action: 'Als Lehrer fortfahren',
  },
  {
    role: 'student',
    title: 'Schüler',
    text: 'Fächer sehen, sich zu Überprüfungen anmelden und Noten und Termine im Blick behalten.',
    action: 'Als Schüler fortfahren',
  },
];

/** Beim ersten Login wählt die Person einmal ihre Rolle. */
export function RolePage() {
  const { loading, profile, role, chooseRole } = useAuth();
  const [saving, setSaving] = useState<Role | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (loading) return null;
  if (!profile) return <Navigate to="/login" replace />;
  if (role) return <Navigate to="/" replace />;

  async function choose(next: Role) {
    setSaving(next);
    setError(null);
    try {
      await chooseRole(next);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Die Rolle wurde nicht gespeichert');
      setSaving(null);
    }
  }

  return (
    <main className="auth-role">
      <Logo size="lg" />
      <header className="auth-role__header">
        <h1 className="t-display">Rolle wählen</h1>
        <p className="t-lead auth-role__lead">
          Die Rolle gilt für dieses Konto und lässt sich danach nicht mehr ändern.
        </p>
      </header>
      {error && (
        <Notice tone="attention" title="Nicht gespeichert">
          {error}
        </Notice>
      )}
      <div className="auth-role__choices">
        {choices.map((choice) => (
          <Card
            key={choice.role}
            title={choice.title}
            serifTitle
            footer={
              <Button
                block
                variant="secondary"
                loading={saving === choice.role}
                disabled={saving !== null}
                onClick={() => choose(choice.role)}
              >
                {choice.action}
              </Button>
            }
          >
            <p className="t-body auth-role__text">{choice.text}</p>
          </Card>
        ))}
      </div>
    </main>
  );
}
