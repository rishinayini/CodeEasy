import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Footer({ note }) {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleSignOut() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <footer className="flex flex-col gap-2 px-6 py-4 text-xs text-muted sm:flex-row sm:items-end sm:justify-between">
      <span>{note}</span>
      <nav className="flex items-center gap-1.5" aria-label="Footer">
        <a href="#privacy" className="hover:text-primary">Privacy</a>
        <span aria-hidden="true">·</span>
        <a href="#terms" className="hover:text-primary">Terms</a>
        {isAuthenticated && (
          <>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={handleSignOut} className="cursor-pointer hover:text-primary">
              Sign out
            </button>
          </>
        )}
      </nav>
    </footer>
  );
}
