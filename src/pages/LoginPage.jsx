import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import Footer from '../components/Footer';
import CodeBackdrop from '../components/CodeBackdrop';
import { MOCK_VALID_PHONE } from '../utils/validatePhone';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const redirectTo = location.state?.from?.pathname ?? '/problems';

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result = login(phone);
    if (result.ok) {
      navigate(redirectTo, { replace: true });
    } else {
      setError(result.error);
    }
  }

  function handleChange(event) {
    setPhone(event.target.value);
    if (error) setError('');
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <CodeBackdrop />

      <div className="relative z-10 flex h-16 items-center justify-end px-6 sm:px-8">
        <ThemeToggle />
      </div>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center gap-10 px-6 md:flex-row md:justify-between md:px-16 lg:px-24">
        <h1 className="m-0 p-6 text-5xl font-semibold text-primary sm:text-7xl">CodeEasy</h1>

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-label="Log in"
          className="flex w-full max-w-[480px] flex-col gap-4 p-4 sm:p-10"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="text-xs font-medium text-primary">
              Phone number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={handleChange}
              placeholder="+254 712 345 678"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'phone-error' : 'phone-hint'}
              className={`h-14 rounded-3xl border bg-page px-5 text-sm text-primary outline-none placeholder:text-placeholder focus:border-purple ${
                error ? 'border-danger' : 'border-line'
              }`}
            />
            {error ? (
              <p id="phone-error" role="alert" className="m-0 text-xs text-danger">
                {error}
              </p>
            ) : (
              <p id="phone-hint" className="m-0 text-xs text-muted">
                Demo number: {MOCK_VALID_PHONE}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="mt-2 h-14 cursor-pointer rounded-3xl bg-action text-sm font-medium text-action-fg transition-opacity hover:opacity-90"
          >
            Log in
          </button>
        </form>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
