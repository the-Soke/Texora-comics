import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { Login, Register } from '../pages/Auth';
import { AdminDashboard, Analytics, CreateComic, CreatorDashboard, Library, MyComics, Notifications, Profile, Settings, UploadEpisode } from '../pages/DashboardPages';

const Home = lazy(() => import('../pages/Home'));
const Browse = lazy(() => import('../pages/Browse'));
const ComicDetails = lazy(() => import('../pages/ComicDetails'));
const EpisodeReader = lazy(() => import('../pages/EpisodeReader'));
const Search = lazy(() => import('../pages/Search'));
const Genre = lazy(() => import('../pages/Genre'));
const Rankings = lazy(() => import('../pages/Rankings'));
const LatestUpdates = lazy(() => import('../pages/LatestUpdates'));

const withSuspense = (element: React.ReactNode) => <Suspense fallback={<LoadingSkeleton />}>{element}</Suspense>;

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: withSuspense(<Home />) },
      { path: 'browse', element: withSuspense(<Browse />) },
      { path: 'comics/:slug', element: withSuspense(<ComicDetails />) },
      { path: 'reader/:episodeId', element: withSuspense(<EpisodeReader />) },
      { path: 'search', element: withSuspense(<Search />) },
      { path: 'genre/:genre', element: withSuspense(<Genre />) },
      { path: 'rankings', element: withSuspense(<Rankings />) },
      { path: 'latest', element: withSuspense(<LatestUpdates />) },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'profile', element: <Profile /> },
      { path: 'library', element: <Library /> },
      { path: 'notifications', element: <Notifications /> },
      { path: 'settings', element: <Settings /> },
      { path: 'creator', element: <CreatorDashboard /> },
      { path: 'my-comics', element: <MyComics /> },
      { path: 'create-comic', element: <CreateComic /> },
      { path: 'upload-episode', element: <UploadEpisode /> },
      { path: 'analytics', element: <Analytics /> },
      { path: 'admin', element: <AdminDashboard /> }
    ]
  }
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
