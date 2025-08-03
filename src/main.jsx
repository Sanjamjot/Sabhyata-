import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import Culture from './Culture';
import Ai from './Ai';
import Todo from './Todo';
import Budget from './Budget';
import Weather from './Weather';
import Maps from './Maps';
import Story from './Story';
import YouTubeSearch from './YouTubeSearch';
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/', 
        element: <Culture />,
      },
      {
        path: '/iti', // Route for Ai component
        element: <Ai />,
      },
      {
        path:'/todo',
        element:<Todo/>,
      },
      {
        path:'/budget',
        element:<Budget/>,
      },
      {
        path:'/weather',
        element:<Weather/>,
      },
      {
        path:'/maps',
        element:<Maps/>,
      },
      {
        path:'/story',
        element:<Story/>,
      },
      {
        path:'/Videos',
        element:<YouTubeSearch/>,
      }

    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
