import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Navigate, RouterProvider, createBrowserRouter, useLocation } from 'react-router';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Works from './pages/Works.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import NotFound from './pages/NotFound.jsx';
import './styles/fonts.css';
import './styles/style.css';

// Old addresses from the plain HTML site keep working
const Moved = ({ to }) => <Navigate to={{ pathname: to, hash: useLocation().hash }} replace />;

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/works', element: <Works /> },
      { path: '/works/:slug', element: <CaseStudy /> },
      { path: '/index.html', element: <Moved to="/" /> },
      { path: '/works.html', element: <Moved to="/works" /> },
      { path: '/case-darc-dmp.html', element: <Moved to="/works/darc-dmp" /> },
      { path: '/case-study-template.html', element: <Moved to="/works/template" /> },
      { path: '*', element: <NotFound /> }
    ]
  }
], { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' });

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
