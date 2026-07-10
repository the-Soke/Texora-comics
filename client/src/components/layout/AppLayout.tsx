import { Outlet } from 'react-router-dom';
import { Footer } from './Footer';
import { MobileNav } from './MobileNav';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-base-bg text-neutral-950 dark:text-neutral-100">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Navbar />
        <main className="px-3 py-5 pb-24 sm:px-6 sm:py-6 lg:pb-6">
          <Outlet />
        </main>
        <Footer />
      </div>
      <MobileNav />
    </div>
  );
}
