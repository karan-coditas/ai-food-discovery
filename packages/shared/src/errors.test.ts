import { describe, expect, it } from 'vitest';
import { ErrorCode, isErrorEnvelope } from './errors.js';

describe('error envelope (D-001 platform scaffold)', () => {
  it('D-001: accepts a well-formed envelope', () => {
    expect(isErrorEnvelope({ error: { code: ErrorCode.NOT_FOUND, message: 'Not found' } })).toBe(true);
  });

  it('D-001: rejects bodies that are not envelopes', () => {
    expect(isErrorEnvelope({ message: 'boom' })).toBe(false);
    expect(isErrorEnvelope({ error: { code: '', message: 'x' } })).toBe(false);
    expect(isErrorEnvelope(null)).toBe(false);
  });
});
