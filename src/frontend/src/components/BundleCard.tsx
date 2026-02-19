import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import type { StickerBundle } from '../backend';
import { ExternalBlob } from '../lib/blobStorage';
import { Package } from 'lucide-react';

interface BundleCardProps {
  bundle: StickerBundle;
}

export default function BundleCard({ bundle }: BundleCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate({ to: '/bundle/$id', params: { id: bundle.id } });
  };

  return (
    <Card
      className="cursor-pointer hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-white/95 backdrop-blur-sm border-4 border-fun-accent overflow-hidden group"
      onClick={handleClick}
    >
      <CardHeader className="bg-gradient-to-br from-fun-pink/20 to-fun-purple/20 pb-4">
        <CardTitle className="text-xl font-bold text-gray-800 group-hover:text-fun-purple transition-colors">
          {bundle.name}
        </CardTitle>
        <CardDescription className="text-gray-600 line-clamp-2">{bundle.description}</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="mb-4">
          {bundle.stickerIds.length > 0 ? (
            <div className="grid grid-cols-3 gap-2">
              {bundle.stickerIds.slice(0, 3).map((stickerId, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-fun-pink/10 to-fun-purple/10 shadow-md"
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
            <div className="aspect-square rounded-xl bg-gradient-to-br from-fun-pink/10 to-fun-purple/10 flex items-center justify-center">
              <Package className="w-12 h-12 text-gray-400" />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold bg-gradient-to-r from-fun-pink to-fun-purple bg-clip-text text-transparent">
            ${Number(bundle.price)}
          </span>
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleClick();
            }}
            className="bg-gradient-to-r from-fun-pink to-fun-purple hover:from-fun-purple hover:to-fun-pink text-white rounded-full px-6"
          >
            View Bundle
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
