import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App';

function renderApp() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

const jsonResponse = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

describe('App shell (D-001 platform scaffold)', () => {
  it('D-001: shows the API status once /health answers', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      jsonResponse(200, { status: 'ok', service: 'dabba-api', version: '0.0.0' }),
    );
    renderApp();
    expect(screen.getByTestId('app-api-status')).toHaveTextContent(/checking/i);
    expect(await screen.findByText(/API ok/)).toBeInTheDocument();
  });

  it('D-001: shows an error state when the API is down', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      jsonResponse(503, { error: { code: 'DEPENDENCY_UNAVAILABLE', message: 'Database unreachable' } }),
    );
    renderApp();
    expect(await screen.findByRole('alert')).toHaveTextContent(/API unavailable/);
  });

  it('D-001: has a skip link and a main landmark', () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(jsonResponse(200, {}));
    renderApp();
    expect(screen.getByRole('link', { name: /skip to content/i })).toHaveAttribute('href', '#main');
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
