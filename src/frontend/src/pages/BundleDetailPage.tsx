import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetBundle, useAddToCart } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalBlob } from '../lib/blobStorage';
import { ArrowLeft, Loader2, ShoppingCart, Package } from 'lucide-react';
import { toast } from 'sonner';

export default function BundleDetailPage() {
  const { id } = useParams({ from: '/bundle/$id' });
  const navigate = useNavigate();
  const { data: bundle, isLoading } = useGetBundle(id);
  const addToCart = useAddToCart();

  const handleAddToCart = async () => {
    if (!bundle) return;

    try {
      await addToCart.mutateAsync({ bundleId: bundle.id, quantity: BigInt(1) });
      toast.success('Added to cart!', {
        description: `${bundle.name} has been added to your cart.`,
      });
    } catch (error) {
      toast.error('Failed to add to cart', {
        description: error instanceof Error ? error.message : 'Please try again.',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 animate-spin text-white" />
      </div>
    );
  }

  if (!bundle) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto bg-white/95 backdrop-blur-sm border-4 border-fun-accent">
          <CardContent className="pt-6 text-center">
            <Package className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-xl text-gray-600 mb-4">Bundle not found</p>
            <Button onClick={() => navigate({ to: '/' })} className="rounded-full">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Shop
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button
        onClick={() => navigate({ to: '/' })}
        variant="outline"
        className="mb-6 rounded-full bg-white/95 backdrop-blur-sm border-2 border-fun-accent hover:bg-fun-pink/10"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Shop
      </Button>

      <Card className="bg-white/95 backdrop-blur-sm border-4 border-fun-accent shadow-2xl">
        <CardHeader className="bg-gradient-to-br from-fun-pink/20 to-fun-purple/20">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle className="text-3xl font-bold text-gray-800 mb-2">{bundle.name}</CardTitle>
              <CardDescription className="text-lg text-gray-600">{bundle.description}</CardDescription>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3">
              <span className="text-4xl font-bold bg-gradient-to-r from-fun-pink to-fun-purple bg-clip-text text-transparent">
                ${Number(bundle.price)}
              </span>
              <Button
                onClick={handleAddToCart}
                disabled={addToCart.isPending}
                className="bg-gradient-to-r from-fun-pink to-fun-purple hover:from-fun-purple hover:to-fun-pink text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
              >
                {addToCart.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Cart
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Stickers in this Bundle</h3>
          {bundle.stickerIds.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {bundle.stickerIds.map((stickerId, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-fun-pink/10 to-fun-purple/10 shadow-lg hover:shadow-2xl transition-all hover:scale-105"
                >
                  <img
                    src={ExternalBlob.fromURL(stickerId).getDirectURL()}
                    alt={`Sticker ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Package className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600">No stickers in this bundle yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
