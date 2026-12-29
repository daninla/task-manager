import { QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { syncPreferencesWithDocument } from '@/shared/preferences/store';
import { createQueryClient } from './query-client';
import { routes } from './routes';
import './styles.css';

const root = document.getElementById('root');
if (!root) {
  throw new Error('Root element is missing');
}

syncPreferencesWithDocument();

createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={createQueryClient()}>
      <RouterProvider router={createBrowserRouter(routes)} />
    </QueryClientProvider>
  </StrictMode>,
);
