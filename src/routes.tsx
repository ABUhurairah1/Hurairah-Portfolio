import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/layouts/RootLayout';
import Home from '@/pages/Home';
import { NotFound } from '@/pages/NotFound';

// Home is the entry point and stays in the main bundle; the project routes are
// split out so a first visit does not pay for them.
const Projects = lazy(() => import('@/pages/Projects'));
const ProjectDetail = lazy(() => import('@/pages/ProjectDetail'));

function Fallback() {
  return <div className="route-fallback" role="status" aria-live="polite" />;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'projects',
        element: (
          <Suspense fallback={<Fallback />}>
            <Projects />
          </Suspense>
        ),
      },
      {
        path: 'projects/:slug',
        element: (
          <Suspense fallback={<Fallback />}>
            <ProjectDetail />
          </Suspense>
        ),
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
