import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import Login from '../features/auth/Login';
import Register from '../features/auth/Register';
import DashboardPage from '../pages/DashboardPage';
import GrievancePage from '../pages/GrievancePage';
import GrievanceDetails from '../features/grievances/GrievanceDetails';
import AdminDashboardPage from '../pages/AdminDashboardPage';
import NotFoundPage from '../pages/NotFoundPage';
import PrivateRoute from './PrivateRoute';

// Placeholder for Officer Dashboard
const OfficerDashboardPage = () => <div>Officer Dashboard</div>;
// Placeholder for Admin Users Page
const AdminUsersPage = () => <div>User Management</div>;

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Citizen Routes */}
      <Route element={<PrivateRoute allowedRoles={['citizen']} />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/grievance/new" element={<GrievancePage />} />
        <Route path="/grievance/:id" element={<GrievanceDetails />} />
      </Route>

      {/* Officer Routes */}
      <Route element={<PrivateRoute allowedRoles={['officer']} />}>
        <Route path="/officer/dashboard" element={<OfficerDashboardPage />} />
        <Route path="/officer/grievance/:id" element={<GrievanceDetails />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<PrivateRoute allowedRoles={['admin']} />}>
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/grievance/:id" element={<GrievanceDetails />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
      </Route>

      {/* Not Found Route */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
