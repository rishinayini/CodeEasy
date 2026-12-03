import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

export default function Header({ showLogo = true }) {
  return (
    <header className="flex h-16 items-center justify-between px-6 sm:pr-8">
      {showLogo ? (
        <Link to="/problems" className="text-2xl font-semibold text-primary no-underline">
          CodeEasy
        </Link>
      ) : (
        <span />
      )}
      <ThemeToggle />
    </header>
  );
}
