import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { OneQRProvider } from './context/OneQRContext';
import ToastContainer from './components/ui/ToastContainer';
import DashboardLayout from './components/layout/DashboardLayout';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

import DashboardPage from './pages/DashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ProfileListPage from './pages/profiles/ProfileListPage';
import ProfileFormPage from './pages/profiles/ProfileFormPage';
import ProfileDetailsPage from './pages/profiles/ProfileDetailsPage';
import QRCodesPage from './pages/QRCodesPage';
import SocialMediaPage from './pages/SocialMediaPage';
import DocumentsPage from './pages/DocumentsPage';
import PlansPage from './pages/PlansPage';
import SettingsPage from './pages/SettingsPage';
import PublicLandingPage from './pages/PublicLandingPage';

export default function App() {
  return (
    <OneQRProvider>
      <BrowserRouter>
        <Routes>
          {/* Auth */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* Public Viewer Landing Page (Scanned QR) */}
          <Route path="/p/:slug" element={<PublicLandingPage />} />

          {/* User & Super Admin Studio */}
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/profiles" element={<ProfileListPage />} />
            <Route path="/profiles/new" element={<ProfileFormPage />} />
            <Route path="/profiles/:id" element={<ProfileDetailsPage />} />
            <Route path="/profiles/:id/edit" element={<ProfileFormPage />} />
            <Route path="/qr-codes" element={<QRCodesPage />} />
            <Route path="/social" element={<SocialMediaPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/plans" element={<PlansPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </OneQRProvider>
  );
}
