import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '@/app/store';

interface ProtectedRouteProps {
  allowedRoles: string[];
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles, children }) => {
  const { user, accessToken } = useSelector((state: RootState) => state.auth);
  if (!accessToken) {
    // If no token is found, redirect to the login page
    return <Navigate to="/" replace />;
  }
  if (!user) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Support both 'ADMIN' and 'ROLE_ADMIN' formats
  const normalizedUserRole = user.role.replace('ROLE_', '');
  const isAuthorized = allowedRoles.some(role => role.replace('ROLE_', '') === normalizedUserRole);

  if (!isAuthorized) {
    return <Navigate to="/unauthorized" replace />;
  }
  // If authenticated, render the child components (i.e., the protected page)
  return <>{children}</>;
};

export default ProtectedRoute;
