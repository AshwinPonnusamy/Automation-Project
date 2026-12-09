import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import FormInput from '../../components/ui/FormInput';
import { useOneQR } from '../../context/OneQRContext';

export default function LoginPage() {
  const [email, setEmail] = useState('alex@kovaroasters.com');
  const [password, setPassword] = useState('••••••••••••');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { addToast, setRole } = useOneQR();

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!email.includes('@')) nextErrors.email = 'Enter a valid email address.';
    if (password.length < 6) nextErrors.password = 'Password must be at least 6 characters.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    addToast('Signed in to OneQR Studio');
    navigate('/');
  };

  return (
    <AuthLayout title="Sign in to OneQR" subtitle="Manage your QR codes and digital profiles.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          label="Email address"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <FormInput
          label="Password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-ink-muted">
            <input type="checkbox" defaultChecked className="rounded border-border text-indigo-600 focus:ring-indigo-500" />
            Keep me signed in
          </label>
          <Link to="/forgot-password" className="font-medium text-indigo-600 hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          onClick={() => setRole('user')}
          className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
        >
          Sign in as User
        </button>

        <button
          type="button"
          onClick={() => {
            setRole('admin');
            addToast('Signed in as Super Admin (Application Owner)');
            navigate('/admin');
          }}
          className="w-full rounded-lg border border-border bg-white py-2.5 text-sm font-semibold text-ink hover:bg-slate-50 transition-colors"
        >
          Sign in as Super Admin
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-ink-muted">
        New to OneQR?{' '}
        <Link to="/register" className="font-semibold text-indigo-600 hover:underline">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
