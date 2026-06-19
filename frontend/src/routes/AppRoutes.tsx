import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import { DomicilioCreatePage } from '../pages/DomicilioCreatePage';
import { DomicilioEditPage } from '../pages/DomicilioEditPage';
import { DomiciliosListPage } from '../pages/DomiciliosListPage';
import { PersonaCreatePage } from '../pages/PersonaCreatePage';
import { PersonaEditPage } from '../pages/PersonaEditPage';
import { PersonasListPage } from '../pages/PersonasListPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <PersonasListPage /> },
      { path: 'personas/nueva', element: <PersonaCreatePage /> },
      { path: 'personas/:id/editar', element: <PersonaEditPage /> },
      { path: 'personas/:personaId/domicilios', element: <DomiciliosListPage /> },
      { path: 'personas/:personaId/domicilios/nuevo', element: <DomicilioCreatePage /> },
      { path: 'personas/:personaId/domicilios/:domicilioId/editar', element: <DomicilioEditPage /> }
    ]
  }
]);

export function AppRoutes() {
  return <RouterProvider router={router} />;
}
