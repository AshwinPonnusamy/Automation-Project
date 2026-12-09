import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import FormInput from '../../components/ui/FormInput';
import { useOneQR } from '../../context/OneQRContext';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { addToast } = useOneQR();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    addToast('Password updated. Sign in with your new password.');
    navigate('/login');
  };

  return (
    <AuthLayout title="Set a new password" subtitle="Choose a strong password for your OneQR workspace.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          label="New password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <FormInput
          label="Confirm new password"
          type="password"
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={error}
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Update password
        </button>
      </form>
      <p className="mt-6 text-center text-xs text-ink-muted">
        <Link to="/login" className="font-semibold text-indigo-600 hover:underline">
          Return to sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
