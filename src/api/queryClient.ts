import { QueryClient } from '@tanstack/react-query';
import { getFriendlyErrorMessage } from '../utils/errors';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        const message = getFriendlyErrorMessage(error);
        return message !== 'Tu sesion ha expirado.' && failureCount < 1;
      },
      refetchOnWindowFocus: false,
    },
  },
});
