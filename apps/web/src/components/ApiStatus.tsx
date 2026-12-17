import { useApiHealth } from '../api/health';

/** Platform placeholder (D-001): shows API connectivity with explicit loading / error / success states. */
export function ApiStatus() {
  const health = useApiHealth();

  if (health.isPending) {
    return (
      <span className="status status--loading" data-testid="app-api-status" role="status">
        Checking API…
      </span>
    );
  }
  if (health.isError) {
    return (
      <span className="status status--error" data-testid="app-api-status" role="alert">
        API unavailable. Start it with npm run dev.
      </span>
    );
  }
  return (
    <span className="status status--ok" data-testid="app-api-status" role="status">
      API ok (v{health.data.version})
    </span>
  );
}
