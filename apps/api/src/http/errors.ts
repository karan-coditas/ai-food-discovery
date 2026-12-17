import { ErrorCode, type ErrorEnvelope } from '@dabba/shared';
import type { FastifyError, FastifyInstance } from 'fastify';
import { ZodError } from 'zod';

/** Throw from services/handlers for expected failures; the error handler turns it into the envelope. */
export class AppError extends Error {
  constructor(
    readonly statusCode: number,
    readonly code: string,
    message: string,
    readonly details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function envelope(
  code: string,
  message: string,
  details?: Record<string, unknown>,
  requestId?: string,
): ErrorEnvelope {
  return { error: { code, message, ...(details ? { details } : {}), ...(requestId ? { requestId } : {}) } };
}

/** Map any thrown error to the single error envelope. Never leaks stack traces or SQL. */
export function toErrorResponse(err: unknown, requestId?: string): { status: number; body: ErrorEnvelope } {
  if (err instanceof AppError) {
    return { status: err.statusCode, body: envelope(err.code, err.message, err.details, requestId) };
  }
  if (err instanceof ZodError) {
    return {
      status: 400,
      body: envelope(
        ErrorCode.VALIDATION_FAILED,
        'Request validation failed',
        { issues: err.issues.map((i) => ({ path: i.path.join('.'), message: i.message })) },
        requestId,
      ),
    };
  }
  const fastifyErr = err as Partial<FastifyError>;
  if (fastifyErr.validation) {
    return {
      status: 400,
      body: envelope(ErrorCode.VALIDATION_FAILED, 'Request validation failed', undefined, requestId),
    };
  }
  if (
    typeof fastifyErr.statusCode === 'number' &&
    fastifyErr.statusCode >= 400 &&
    fastifyErr.statusCode < 500
  ) {
    return {
      status: fastifyErr.statusCode,
      body: envelope(
        fastifyErr.code ?? 'BAD_REQUEST',
        fastifyErr.message ?? 'Bad request',
        undefined,
        requestId,
      ),
    };
  }
  return {
    status: 500,
    body: envelope(ErrorCode.INTERNAL_ERROR, 'Something went wrong', undefined, requestId),
  };
}

export function registerErrorHandling(app: FastifyInstance): void {
  app.setErrorHandler((err, req, reply) => {
    const { status, body } = toErrorResponse(err, req.id);
    if (status >= 500) req.log.error({ err }, 'unhandled error');
    void reply.status(status).send(body);
  });
  app.setNotFoundHandler((req, reply) => {
    void reply.status(404).send(envelope(ErrorCode.NOT_FOUND, 'Route not found', undefined, req.id));
  });
}
