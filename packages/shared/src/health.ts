import { z } from 'zod';

export const healthResponseSchema = z.object({
  status: z.literal('ok'),
  service: z.literal('dabba-api'),
  version: z.string(),
});
export type HealthResponse = z.infer<typeof healthResponseSchema>;

export const readinessResponseSchema = z.object({
  status: z.literal('ready'),
  checks: z.object({ database: z.literal('ok') }),
});
export type ReadinessResponse = z.infer<typeof readinessResponseSchema>;
