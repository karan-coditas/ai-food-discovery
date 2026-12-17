import type { ReactNode } from 'react';

/**
 * Minimal shell until `/design-system` produces docs/06-design/layout.html.
 * Then rebuild this from the mobile and console shells defined there.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="app-header" data-testid="app-header">
        <h1>Dabba</h1>
      </header>
      <main id="main" className="app-main" data-testid="app-main">
        {children}
      </main>
    </>
  );
}
