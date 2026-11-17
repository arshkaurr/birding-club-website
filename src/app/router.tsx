import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './Layout';
import HomePage from '../pages/home/HomePage';
import EventsPage from '../pages/events/EventsPage';
import TeamPage from '../pages/team/TeamPage';
import JoinPage from '../pages/join/JoinPage';
import ContactPage from '../pages/contact/ContactPage';
import NotFoundPage from '../pages/not-found/NotFoundPage';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/events', element: <EventsPage /> },
      { path: '/team', element: <TeamPage /> },
      { path: '/join', element: <JoinPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
