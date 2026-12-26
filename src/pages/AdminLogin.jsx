import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function AdminLogin() {
  const { t } = useLanguage();
  const { login, user, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) return <Navigate to="/admin" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(t('common.error'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <h1 className="mb-6 text-center text-2xl font-extrabold text-navy">{t('admin.login')}</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl border border-steel-50 bg-white p-6 shadow-card">
        <label className="flex flex-col gap-1 text-sm font-semibold text-navy">
          {t('admin.email')}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="rounded-lg border border-steel-50 px-3 py-2 text-sm font-normal focus:border-ocean"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold text-navy">
          {t('admin.password')}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="rounded-lg border border-steel-50 px-3 py-2 text-sm font-normal focus:border-ocean"
          />
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="mt-2 flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white transition hover:bg-navy-700 disabled:opacity-60"
        >
          <LogIn size={16} />
          {t('admin.signIn')}
        </button>
      </form>
    </div>
  );
}
