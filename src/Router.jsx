import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import UserDetail from './pages/UserDetail';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Dashboard />,
  },
  {
    path: '/user/:id',
    element: <UserDetail />,
  },
]);

const Router = () => {
  return <RouterProvider router={router} />;
};

export default Router;
