import { useGetAllBundles } from '../hooks/useQueries';
import BundleCard from '../components/BundleCard';
import { Loader2 } from 'lucide-react';

export default function HomePage() {
  const { data: bundles, isLoading } = useGetAllBundles();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12 rounded-3xl overflow-hidden shadow-2xl">
        <img
          src="/assets/generated/hero-banner.dim_1200x400.png"
          alt="Sticker Bundle Shop"
          className="w-full h-auto object-cover"
        />
      </div>

      <div className="mb-8">
        <h2 className="text-4xl font-bold text-white text-center mb-4 drop-shadow-lg">
          Explore Our Sticker Bundles
        </h2>
        <p className="text-white/90 text-center text-lg max-w-2xl mx-auto drop-shadow">
          Discover amazing collections of stickers to brighten up your day!
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-12 h-12 animate-spin text-white" />
        </div>
      ) : bundles && bundles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bundles.map((bundle) => (
            <BundleCard key={bundle.id} bundle={bundle} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-white text-xl drop-shadow">No bundles available yet. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
