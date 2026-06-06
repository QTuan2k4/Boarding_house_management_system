import AdminLayout from '@/layouts/AdminLayout';
import AdminDashboard from '@/pages/admin/dashboard';
import AdminLogin from '@/pages/login/page';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/app/store';

const RootRedirect = () => {
  const { user, accessToken } = useSelector((state: RootState) => state.auth);
  if (!accessToken || !user) return <Navigate to="/login" replace />;
  const role = user.role.replace('ROLE_', '');
  if (role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />;
  return <Navigate to="/dashboard" replace />;
};
import ProtectedRoute from './ProtectedRoute';
import AdminRegister from '@/pages/register/page';
import ForgotPassword from '@/pages/forgotPassword';
import RoomsPage from '@/pages/admin/rooms';
import ServicesPage from '@/pages/admin/services';
import ContractsPage from '@/pages/admin/contracts';
import AdminContractDetailPage from '@/pages/admin/contracts/AdminContractDetailPage';
import CreateContractPage from '@/pages/admin/contracts/CreateContractPage';
import InvoicesPage from '@/pages/admin/invoices';
import VNPayCallback from '@/pages/admin/payments/VNPayCallback';

import UserLayout from '@/layouts/UserLayout';
import UserDashboard from '@/pages/dashboard';
import UserInvoicesPage from '@/pages/invoices/UserInvoicesPage';
import UserVNPayCallback from '@/pages/payments/UserVNPayCallback';
import AdminInvoiceDetailPage from '@/pages/admin/invoices/InvoiceDetailPage';
import UserInvoiceDetailPage from '@/pages/invoices/InvoiceDetailPage';
import AdminNotificationsPage from '@/pages/admin/notifications';
import UserContractsPage from '@/pages/contracts/UserContractsPage';
import ContractDetailPage from '@/pages/contracts/ContractDetailPage';
import SettingsPage from '@/pages/settings/SettingsPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <AdminLogin />,
  },
  {
    path: '/register',
    element: <AdminRegister />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPassword />,
  },
  {
    path: '/unauthorized',
    element: (
      <div className="min-h-screen flex items-center justify-center bg-surface text-on-surface">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-error">403 - Không có quyền truy cập</h1>
          <p className="text-on-surface-variant">Tài khoản của bạn không có quyền truy cập vào trang này.</p>
          <a href="/login" className="text-primary-container hover:underline block mt-4">Quay lại đăng nhập</a>
        </div>
      </div>
    ),
  },

  {
    path: '/admin',
    element: (
      <ProtectedRoute allowedRoles={['ADMIN']}>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: '', element: <AdminDashboard /> },
      { path: 'dashboard', element: <AdminDashboard /> },
      { path: 'rooms', element: <RoomsPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'contracts', element: <ContractsPage /> },
      { path: 'contracts/:id', element: <AdminContractDetailPage /> },
      { path: 'contracts/create', element: <CreateContractPage /> },
      { path: 'invoices', element: <InvoicesPage /> },
      { path: 'invoices/:id', element: <AdminInvoiceDetailPage /> },
      { path: 'notifications', element: <AdminNotificationsPage /> },
      { path: 'payments/vnpay/callback', element: <VNPayCallback /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
  {
    path: '/',
    element: <RootRedirect />
  },
  {
    element: (
      <ProtectedRoute allowedRoles={['USER']}>
        <UserLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'dashboard',
        element: <UserDashboard />,
      },
      {
        path: 'invoices',
        element: <UserInvoicesPage />,
      },
      {
        path: 'invoices/:id',
        element: <UserInvoiceDetailPage />,
      },
      {
        path: 'contracts',
        element: <UserContractsPage />,
      },
      {
        path: 'contracts/:id',
        element: <ContractDetailPage />,
      },
      {
        path: 'payments/vnpay/callback',
        element: <UserVNPayCallback />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
      },
    ],
  },
]);
