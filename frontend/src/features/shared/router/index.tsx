import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';
import { LoginPage, RegisterPage } from '~/features/auth/pages';
import { ProductDetailPage, ProductsPage } from '~/features/products/pages';
import { CartPage } from '~/features/cart/pages';
import { CheckoutPage } from '~/features/checkout/pages';
import { OrdersPage } from '~/features/orders/pages';
import { ProfilePage } from '~/features/profile/pages';
import { AdminOrdersPage, AdminProductsPage } from '~/features/admin/pages';
import { PrivateRoute } from './PrivateRoute';
import { Layout } from '../components';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/products', element: <ProductsPage /> },
      { path: '/products/:uuid', element: <ProductDetailPage /> },
      { path: '/cart', element: <CartPage /> },
      {
        element: <PrivateRoute allowedRoles={['USER']} />,
        children: [
          { path: '/checkout', element: <CheckoutPage /> },
          { path: '/orders', element: <OrdersPage /> },
          { path: '/profile', element: <ProfilePage /> },
        ],
      },
      {
        element: <PrivateRoute allowedRoles={['ADMIN']} />,
        children: [
          { path: '/admin/users', element: <AdminProductsPage /> },
          { path: '/admin/products', element: <AdminProductsPage /> },
          { path: '/admin/orders', element: <AdminOrdersPage /> },
        ],
      },
      { path: '*', element: <Navigate to='/products' replace /> },
      { path: '/', element: <Navigate to='/products' replace /> },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
