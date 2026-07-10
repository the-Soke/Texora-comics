import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ComicRow } from '../components/comics/ComicRow';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { useComics } from '../hooks/useComics';

export default function Home() {
  const { data = [], isLoading } = useComics();

  if (isLoading) return <LoadingSkeleton />;

  return (
    <div className="space-y-10">
      <div className="row-scroll flex gap-2 overflow-x-auto pb-1">
        {['All', 'New', 'Deals', 'Comics', 'Crowdfunding', 'Manga', 'Afrofuturism'].map((item, index) => (
          <button key={item} className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold ${index === 0 ? 'bg-brand text-white' : 'bg-base-raised text-neutral-700 dark:text-neutral-200'}`}>{item}</button>
        ))}
      </div>
      <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-2xl border border-base-border bg-base-panel sm:rounded-3xl md:flex md:h-[380px]">
        <div className="z-10 flex flex-col justify-center p-5 sm:p-8 md:w-[40%] md:p-10">
          <span className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-brand">Originals - Ekwueme Saga</span>
          <h1 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl md:text-[2.4rem]">Witches battle demons and the apocalypse</h1>
          <Link to="/comics/danfo-chronicles" className="mt-6 self-start rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-hover">Start Reading</Link>
        </div>
        <div className="relative h-56 overflow-hidden md:h-full md:w-[60%]" style={{ background: data[0]?.bannerGradient }}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <p className="absolute bottom-5 right-5 text-right font-display text-2xl font-black tracking-tight text-white drop-shadow-lg sm:bottom-6 sm:right-8 sm:text-3xl md:text-4xl">BLACK CAT<span className="block text-brand">SOCIAL CLUB</span></p>
        </div>
      </motion.section>
      <ComicRow title="Trending in Lagos" subtitle="42 new releases from creators across the city." comics={data} />
      <ComicRow title="Afrofuturism Weekly" subtitle="58 new titles added to Gold this week." comics={[...data].reverse()} />
    </div>
  );
}
