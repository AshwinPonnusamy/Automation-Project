import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import FormInput from '../../components/ui/FormInput';
import { useOneQR } from '../../context/OneQRContext';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useOneQR();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
    addToast('Password reset link sent');
  };

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your account email and we will send a reset link."
    >
      {sent ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            Reset instructions have been prepared for <span className="font-semibold">{email}</span>.
          </div>
          <button
            type="button"
            onClick={() => navigate('/reset-password')}
            className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Continue to Reset Password
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput
            label="Email address"
            type="email"
            required
            placeholder="alex@kovaroasters.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Send reset link
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-xs text-ink-muted">
        Remembered your password?{' '}
        <Link to="/login" className="font-semibold text-indigo-600 hover:underline">
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
