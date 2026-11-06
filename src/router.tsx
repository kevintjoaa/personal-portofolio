import { createBrowserRouter } from 'react-router-dom'
import HomePage from './pages/HomePage'
import HomeDarkPage from './pages/HomeDarkPage'
import ContactPage from './pages/ContactPage'
import ServicesDetailsPage from './pages/ServicesDetailsPage'
import ProjectDetailsPage from './pages/ProjectDetailsPage'
import ServicePage from './pages/ServicePage'
import ProjectsPage from './pages/ProjectsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/home-dark',
    element: <HomeDarkPage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    path: '/services-details',
    element: <ServicesDetailsPage />,
  },
  {
    path: '/project-details/:id',
    element: <ProjectDetailsPage />,
  },
  {
    path: '/service',
    element: <ServicePage />,
  },
  {
    path: '/projects',
    element: <ProjectsPage />,
  },
])

