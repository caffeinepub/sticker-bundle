import { ShoppingCart } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Badge } from '@/components/ui/badge';
import { useViewCart } from '../hooks/useQueries';

export default function CartIcon() {
  const { data: cart } = useViewCart();
  const itemCount = cart?.items.length || 0;

  return (
    <Link
      to="/cart"
      className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-fun-pink to-fun-purple text-white hover:shadow-lg transition-all hover:scale-105"
    >
      <ShoppingCart className="w-5 h-5" />
      <span className="hidden sm:inline font-medium">Cart</span>
      {itemCount > 0 && (
        <Badge className="absolute -top-2 -right-2 bg-fun-orange text-white border-2 border-white min-w-[24px] h-6 flex items-center justify-center rounded-full">
          {itemCount}
        </Badge>
      )}
    </Link>
  );
}
