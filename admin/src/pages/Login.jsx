import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const inputBase =
  'w-full rounded-md border border-[#0C3B2E]/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#0C3B2E] focus:ring-2 focus:ring-[#0C3B2E]/30';

const buttonBase =
  'w-full rounded-md bg-[#0C3B2E] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0C3B2E]/90 disabled:cursor-not-allowed disabled:bg-[#0C3B2E]/40';

const fieldLabel = 'text-sm font-medium text-[#0C3B2E]';

const Login = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login(email.trim(), password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please verify your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4E9D8] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-6 text-center">
          <img src="/logo.png" alt="Car Connect" className="mx-auto h-12 w-auto" />
          <h1 className="mt-4 text-2xl font-bold text-[#0C3B2E]">Admin Portal</h1>
          <p className="mt-2 text-sm text-[#0C3B2E]/70">
            Sign in with your administrator account to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="email" className={fieldLabel}>
              Email Address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              className={inputBase}
              placeholder="admin@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className={fieldLabel}>
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              className={inputBase}
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          {error && (
            <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <button type="submit" className={buttonBase} disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
