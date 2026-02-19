import { Link, useNavigate } from '@tanstack/react-router';
import CartIcon from './CartIcon';
import { Package, ShoppingBag, Settings } from 'lucide-react';
import { SiCaffeine } from 'react-icons/si';

export default function Layout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'sticker-bundle-app'
  );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-fun-pink via-fun-purple to-fun-orange">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-lg border-b-4 border-fun-accent">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate({ to: '/' })}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="bg-gradient-to-br from-fun-pink to-fun-purple p-3 rounded-2xl shadow-md group-hover:scale-110 transition-transform">
                <Package className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-fun-pink via-fun-purple to-fun-orange bg-clip-text text-transparent">
                Sticker Bundle Shop
              </h1>
            </button>

            <nav className="flex items-center gap-6">
              <Link
                to="/"
                className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-fun-pink/10 transition-colors font-medium text-gray-700 hover:text-fun-pink"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="hidden sm:inline">Shop</span>
              </Link>
              <Link
                to="/admin"
                className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-fun-purple/10 transition-colors font-medium text-gray-700 hover:text-fun-purple"
              >
                <Settings className="w-5 h-5" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
              <CartIcon />
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-white/95 backdrop-blur-sm border-t-4 border-fun-accent mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex items-center gap-2 text-gray-600">
              <span>© {currentYear} Sticker Bundle Shop</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Built with</span>
              <SiCaffeine className="w-4 h-4 text-fun-pink" />
              <span>using</span>
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fun-purple hover:text-fun-pink transition-colors font-medium"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
