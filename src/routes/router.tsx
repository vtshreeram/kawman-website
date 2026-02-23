// ** import core packages
import { createBrowserRouter } from 'react-router-dom';

// ** import sub pages/sections
import { HomePage } from '@/modules/home';
import { AboutPage } from '@/modules/about';
import { ContactPage } from '@/modules/contact';
import { ProductPage } from '@/modules/product';
import MainLayout from '@/components/layout/MainLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
      {
        path: 'product',
        element: <ProductPage />,
      },
      {
        index: true,
        element: <HomePage />, // Defaulting to Home
      }
    ]
  }
]);
