import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import ViewStory from './viewStory.jsx'
import Profile from './Profile.jsx'
import Followers from './Followers.jsx'
import Edit from './Edit.jsx'
import Sidebar from './sidebar.jsx'; // Make sure the path is correct

// 1. Create a Layout component
const AppLayout = () => (
  <div className="d-flex">
    <div style={{ width: '250px' }}>
      <Sidebar />
    </div>
    <div className="flex-grow-1">
      {/* Outlet renders the children routes (Home, Profile, etc.) */}
      <Outlet />
    </div>
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />, // The Sidebar "frame"
    children: [
      {
        path: "/",
        element: <App /> // This is your Home Feed (Stories, Posts, Suggestions)
      },
      {
        path: '/profile',
        element: <Profile />
      },
      {
        path: "/followers",
        element: <Followers />
      }
    ]
  },
  {
    path: '/story/:id/:tot',
    element: <ViewStory /> // Full screen, no Sidebar
  },
  {
    path: "/edit",
    element: <Edit /> // Full screen, no Sidebar (like the mobile app)
  }
])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)