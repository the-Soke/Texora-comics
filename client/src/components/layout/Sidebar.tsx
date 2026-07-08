import { NavLink } from 'react-router-dom';
import { Logo } from '../common/Logo';

const links = [
  ['Home', '/'],
  ['Browse', '/browse'],
  ['Rankings', '/rankings'],
  ['Latest', '/latest'],
  ['Library', '/library'],
  ['Creator', '/creator'],
  ['Admin', '/admin']
];

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-base-border bg-base-panel lg:flex">
      <div className="flex h-16 items-center px-5"><Logo /></div>
      <nav className="mt-2 space-y-1 px-3">
        {links.map(([label, href]) => (
          <NavLink key={href} to={href} end={href === '/'} className={({ isActive }) => `flex rounded-full px-3 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-base-raised text-brand' : 'text-neutral-700 hover:bg-base-raised dark:text-neutral-300'}`}>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="mx-5 my-5 h-px bg-base-border" />
      <div className="px-5">
        <p className="font-display text-[15px] font-bold">Level Up & Save</p>
        <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">Exclusive creator analytics and early episodes for Gold members.</p>
        <button className="mt-3 w-full rounded-full bg-brand py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-hover">Join Gold Today</button>
      </div>
    </aside>
  );
}
