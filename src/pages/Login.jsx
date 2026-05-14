import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Chrome } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

import SEO from '../components/SEO';
import { getFirebaseErrorMessage } from '../utils/firebaseErrors';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle, resetPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.from?.pathname || '/dashboard';

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    try {
      await login(form);
      toast.success('Welcome back');
      navigate(destination, { replace: true });
    } catch (error) {
      toast.error(getFirebaseErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  async function handleReset() {
    if (!form.email) {
      toast.error('Enter your email first');
      return;
    }
    await resetPassword(form.email);
    toast.success('Password reset email sent');
  }

  async function handleGoogle() {
    try {
      await loginWithGoogle();
      toast.success('Signed in with Google');
      navigate(destination, { replace: true });
    } catch (error) {
      toast.error(getFirebaseErrorMessage(error));
    }
  }

  return (
    <section className="w-full max-w-md rounded-lg border border-zinc-200 bg-white p-6 shadow-soft dark:border-zinc-800 dark:bg-zinc-900">
      <SEO title="Login" description="Log in to letsknowtrue." />
      <Link to="/" className="flex items-center gap-2 font-bold text-lg lg:hidden">
        <svg width="28" height="28" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="36" height="36" rx="8" fill="#0f172a"/>
          <path d="M7 10h3v11h6v3H7V10z" fill="#22d3ee"/>
          <path d="M17 10h3v5l4-5h4l-5 6 5 8h-4l-3.5-5.5L19 21v3h-2V10z" fill="#06b6d4"/>
          <circle cx="27" cy="9" r="3" fill="#22d3ee" opacity="0.9"/>
        </svg>
        <span><span className="text-cyan-500">lets</span><span className="text-sky-400">know</span><span className="text-teal-400">true</span></span>
      </Link>
      <h1 className="mt-6 font-serif text-4xl font-bold">Log in</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-300">Continue writing, saving, and joining discussions.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input id="email" name="email" type="email" className="input mt-2" value={form.email} onChange={updateField} required />
        </div>
        <div>
          <label className="label" htmlFor="password">
            Password
          </label>
          <input id="password" name="password" type="password" className="input mt-2" value={form.password} onChange={updateField} minLength="6" required />
        </div>
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? 'Logging in...' : 'Log in'}
        </button>
      </form>

      <button type="button" onClick={handleGoogle} className="btn-secondary mt-3 w-full">
        <Chrome size={18} />
        Continue with Google
      </button>

      <button type="button" onClick={handleReset} className="mt-4 text-sm font-semibold text-skybrand">
        Forgot password?
      </button>
      <p className="mt-6 text-sm text-zinc-600 dark:text-zinc-300">
        New here?{' '}
        <Link to="/signup" className="font-semibold text-skybrand">
          Create an account
        </Link>
      </p>
    </section>
  );
}
