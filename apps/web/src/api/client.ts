import { isErrorEnvelope, type ErrorEnvelope } from '@dabba/shared';
import type { z } from 'zod';

/** The single API client layer (.claude/rules/frontend-react.md). All calls go through here. */
export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? '/api';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly envelope: ErrorEnvelope | null,
  ) {
    super(envelope?.error.message ?? `Request failed with status ${status}`);
    this.name = 'ApiError';
  }

  get code(): string {
    return this.envelope?.error.code ?? 'UNKNOWN';
  }
}

export async function apiGet<T>(path: string, schema: z.ZodType<T>, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    headers: { accept: 'application/json' },
    ...init,
  });
  const body: unknown = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, isErrorEnvelope(body) ? body : null);
  return schema.parse(body);
}
