import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Logo } from '../common/Logo';
import { SearchBar } from '../common/SearchBar';

export function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 border-b border-base-border bg-base-bg/95 backdrop-blur">
      <div className="flex h-16 items-center gap-4 px-4 sm:px-6">
        <div className="lg:hidden"><Logo /></div>
        <SearchBar compact />
        <button onClick={toggleTheme} className="hidden rounded-full bg-base-raised px-3 py-2 text-sm font-semibold sm:inline">
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
        {user ? (
          <div className="flex items-center gap-2">
            <Link to="/profile" className="h-9 w-9 shrink-0 rounded-full border border-base-border" style={{ background: user.avatarGradient }} aria-label="Profile" />
            <button onClick={logout} className="hidden rounded-full bg-base-raised px-3 py-2 text-sm font-semibold sm:inline">Log out</button>
          </div>
        ) : (
          <Link to="/login" className="shrink-0 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white">Log in</Link>
        )}
      </div>
    </header>
  );
}
