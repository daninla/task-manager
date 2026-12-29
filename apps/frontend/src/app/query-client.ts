import { QueryClient } from '@tanstack/react-query';
import { ApiError } from '../shared/api/client';

export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        // Client errors (400, 404) will not succeed on retry.
        retry: (failures, error) =>
          failures < 2 && !(error instanceof ApiError && error.isClientError),
      },
    },
  });
