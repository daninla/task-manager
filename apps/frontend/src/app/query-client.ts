import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { projectKeys } from '../entities/project/queries';
import { ApiError } from '../shared/api/client';

export function createQueryClient(): QueryClient {
  // A 404 can mean that the project was deleted elsewhere, so the navigation may be stale.
  const onError = (error: Error) => {
    if (error instanceof ApiError && error.status === 404) {
      void queryClient.invalidateQueries({ queryKey: projectKeys.all });
    }
  };

  const queryClient = new QueryClient({
    queryCache: new QueryCache({ onError }),
    mutationCache: new MutationCache({ onError }),
    defaultOptions: {
      // The API may be on this machine, so the browser's offline state must not pause requests.
      mutations: { networkMode: 'always' },
      queries: {
        networkMode: 'always',
        staleTime: 30_000,
        // Client errors (400, 404) will not succeed on retry.
        retry: (failures, error) =>
          failures < 2 && !(error instanceof ApiError && error.isClientError),
      },
    },
  });
  return queryClient;
}
