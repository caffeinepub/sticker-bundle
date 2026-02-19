import { useViewCart, useCheckout, useGetAllBundles } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalBlob } from '../lib/blobStorage';
import { Loader2, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from '@tanstack/react-router';

export default function CartPage() {
  const { data: cart, isLoading: cartLoading } = useViewCart();
  const { data: bundles } = useGetAllBundles();
  const checkout = useCheckout();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    try {
      await checkout.mutateAsync();
      toast.success('Checkout successful!', {
        description: 'Thank you for your purchase!',
      });
      navigate({ to: '/' });
    } catch (error) {
      toast.error('Checkout failed', {
        description: error instanceof Error ? error.message : 'Please try again.',
      });
    }
  };

  if (cartLoading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 animate-spin text-white" />
      </div>
    );
  }

  const cartItems = cart?.items || [];
  const isEmpty = cartItems.length === 0;

  const totalPrice = cartItems.reduce((sum, item) => {
    const bundle = bundles?.find((b) => b.id === item.bundleId);
    return sum + (bundle ? Number(bundle.price) * Number(item.quantity) : 0);
  }, 0);

  if (isEmpty) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto bg-white/95 backdrop-blur-sm border-4 border-fun-accent shadow-2xl">
          <CardContent className="pt-12 pb-12 text-center">
            <img
              src="/assets/generated/empty-cart.dim_128x128.png"
              alt="Empty Cart"
              className="w-32 h-32 mx-auto mb-6 opacity-50"
            />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some amazing sticker bundles to get started!</p>
            <Button
              onClick={() => navigate({ to: '/' })}
              className="bg-gradient-to-r from-fun-pink to-fun-purple hover:from-fun-purple hover:to-fun-pink text-white rounded-full px-8"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Start Shopping
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white text-center mb-8 drop-shadow-lg">Your Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item, index) => {
            const bundle = bundles?.find((b) => b.id === item.bundleId);
            if (!bundle) return null;

            return (
              <Card
                key={index}
                className="bg-white/95 backdrop-blur-sm border-4 border-fun-accent shadow-lg hover:shadow-xl transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-gradient-to-br from-fun-pink/10 to-fun-purple/10 flex-shrink-0">
                      {bundle.stickerIds.length > 0 ? (
                        <img
                          src={ExternalBlob.fromURL(bundle.stickerIds[0]).getDirectURL()}
                          alt={bundle.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ShoppingCart className="w-8 h-8 text-gray-400" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{bundle.name}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{bundle.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <span className="text-gray-600">Quantity: {Number(item.quantity)}</span>
                          <span className="text-xl font-bold bg-gradient-to-r from-fun-pink to-fun-purple bg-clip-text text-transparent">
                            ${Number(bundle.price) * Number(item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="lg:col-span-1">
          <Card className="bg-white/95 backdrop-blur-sm border-4 border-fun-accent shadow-2xl sticky top-24">
            <CardHeader className="bg-gradient-to-br from-fun-pink/20 to-fun-purple/20">
              <CardTitle className="text-2xl">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between text-lg">
                <span className="text-gray-600">Items:</span>
                <span className="font-semibold">{cartItems.length}</span>
              </div>
              <div className="border-t-2 border-fun-accent pt-4">
                <div className="flex justify-between text-2xl font-bold">
                  <span>Total:</span>
                  <span className="bg-gradient-to-r from-fun-pink to-fun-purple bg-clip-text text-transparent">
                    ${totalPrice}
                  </span>
                </div>
              </div>
              <Button
                onClick={handleCheckout}
                disabled={checkout.isPending}
                className="w-full bg-gradient-to-r from-fun-pink to-fun-purple hover:from-fun-purple hover:to-fun-pink text-white rounded-full py-6 text-lg shadow-lg hover:shadow-xl transition-all"
              >
                {checkout.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Checkout'
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
