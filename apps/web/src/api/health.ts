import { healthResponseSchema } from '@dabba/shared';
import { useQuery } from '@tanstack/react-query';
import { apiGet } from './client';

export function useApiHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: ({ signal }) => apiGet('/health', healthResponseSchema, { signal }),
  });
}
