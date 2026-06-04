import { createBrowserRouter, Navigate } from 'react-router-dom';
import Home from './components/pages/Home/Home';
import Hotel from './components/pages/Hotel/Hotel';
import HotelOverview from './components/pages/HotelOverview/HotelOverview';
import BookHotel from './components/pages/BookHotel/BookHotel';
import Profile from './components/pages/Profile/Profile';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Navigate to="/home" replace />,
    },
    {
        path: '/home',
        element: <Home />,
    },
    {
        path: '/hotel',
        element: <Hotel />
    },
    {
        path: 'hoteloverview',
        element: <HotelOverview />
    },
    {
        path: 'bookhotel',
        element: <BookHotel />

    },
    {
        path: 'profile',
        element: <Profile />
    }
]);

export default router;