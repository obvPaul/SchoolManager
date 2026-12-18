import { ApiError, api } from './api';
import { supabase } from './supabase';

vi.mock('./supabase', () => ({
  supabase: { auth: { getSession: vi.fn() } },
}));

const getSession = vi.mocked(supabase.auth.getSession);
const fetchMock = vi.fn<typeof fetch>();

function jsonResponse(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function mockSession(accessToken: string | null) {
  const session = accessToken ? { access_token: accessToken } : null;
  getSession.mockResolvedValue({ data: { session }, error: null } as Awaited<
    ReturnType<typeof supabase.auth.getSession>
  >);
}

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
  fetchMock.mockReset();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('api', () => {
  it('returns data and sends the supabase token', async () => {
    mockSession('token-123');
    fetchMock.mockResolvedValue(jsonResponse(200, { data: { status: 'ok' } }));

    await expect(api.get('/health')).resolves.toEqual({ status: 'ok' });

    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('/api/health');
    expect(init?.headers).toEqual({ Authorization: 'Bearer token-123' });
  });

  it('sends a json body without token when logged out', async () => {
    mockSession(null);
    fetchMock.mockResolvedValue(jsonResponse(201, { data: { id: '1' } }));

    await api.post('/things', { name: 'Test' });

    const [, init] = fetchMock.mock.calls[0]!;
    expect(init?.method).toBe('POST');
    expect(init?.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(init?.body).toBe('{"name":"Test"}');
  });

  it('throws an ApiError with code and message', async () => {
    mockSession('token-123');
    fetchMock.mockResolvedValue(
      jsonResponse(403, { error: { code: 'forbidden', message: 'Nur für Lehrer' } }),
    );

    const error = await api.delete('/things/1').catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 403, code: 'forbidden', message: 'Nur für Lehrer' });
  });
});
