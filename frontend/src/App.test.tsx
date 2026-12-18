import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { supabase } from '@/lib/supabase';
import { App } from './App';

vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn().mockResolvedValue({ data: { session: null }, error: null }),
      onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
    },
  },
}));

beforeEach(() => {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: false, media: query }));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App', () => {
  it('sends logged out users to the login page', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByRole('button', { name: 'Mit Google anmelden' })).toBeInTheDocument();
    expect(supabase.auth.getSession).toHaveBeenCalled();
  });
});
