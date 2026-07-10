import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const primaryLinks = [
  ['Home', '/'],
  ['Browse', '/browse'],
  ['Latest', '/latest'],
  ['Library', '/library']
];

export function MobileNav() {
  const { user } = useAuth();
  const accountLink = user ? '/profile' : '/login';

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-base-border bg-base-panel/95 px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
        {primaryLinks.map(([label, href]) => (
          <MobileNavLink key={href} href={href} label={label} />
        ))}
        <MobileNavLink href={accountLink} label={user ? 'Me' : 'Login'} />
      </div>
    </nav>
  );
}

function MobileNavLink({ href, label }: { href: string; label: string }) {
  return (
    <NavLink
      to={href}
      end={href === '/'}
      className={({ isActive }) =>
        `flex min-h-11 items-center justify-center rounded-lg px-1 text-[11px] font-bold transition ${
          isActive ? 'bg-base-raised text-brand' : 'text-neutral-600 dark:text-neutral-300'
        }`
      }
    >
      {label}
    </NavLink>
  );
}
