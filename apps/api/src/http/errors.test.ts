import { ErrorCode } from '@dabba/shared';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { AppError, toErrorResponse } from './errors.js';

describe('toErrorResponse (D-001 platform scaffold)', () => {
  it('D-001: maps an AppError to its status and code', () => {
    const res = toErrorResponse(
      new AppError(422, ErrorCode.BUSINESS_RULE_VIOLATED, 'Cut-off passed'),
      'req-1',
    );
    expect(res.status).toBe(422);
    expect(res.body).toEqual({
      error: { code: 'BUSINESS_RULE_VIOLATED', message: 'Cut-off passed', requestId: 'req-1' },
    });
  });

  it('D-001: maps a ZodError to 400 VALIDATION_FAILED with issue paths', () => {
    const result = z.object({ name: z.string() }).safeParse({ name: 1 });
    const res = toErrorResponse(result.error);
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe(ErrorCode.VALIDATION_FAILED);
    expect(res.body.error.details).toEqual({ issues: [expect.objectContaining({ path: 'name' })] });
  });

  it('D-001: hides internal error details behind a generic 500', () => {
    const res = toErrorResponse(new Error('relation "users" does not exist'));
    expect(res.status).toBe(500);
    expect(res.body.error).toEqual({ code: ErrorCode.INTERNAL_ERROR, message: 'Something went wrong' });
    expect(JSON.stringify(res.body)).not.toContain('relation');
  });
});
