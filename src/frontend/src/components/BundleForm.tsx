import { useState } from 'react';
import { useCreateBundle, useUpdateBundle } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { ExternalBlob } from '../lib/blobStorage';
import { Loader2, Upload, X } from 'lucide-react';
import { toast } from 'sonner';
import type { StickerBundle } from '../backend';

interface BundleFormProps {
  bundle?: StickerBundle;
  onSuccess?: () => void;
}

export default function BundleForm({ bundle, onSuccess }: BundleFormProps) {
  const [id, setId] = useState(bundle?.id || '');
  const [name, setName] = useState(bundle?.name || '');
  const [description, setDescription] = useState(bundle?.description || '');
  const [price, setPrice] = useState(bundle ? Number(bundle.price).toString() : '');
  const [files, setFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});

  const createBundle = useCreateBundle();
  const updateBundle = useUpdateBundle();

  const isEditing = !!bundle;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!id || !name || !description || !price) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!isEditing && files.length === 0) {
      toast.error('Please upload at least one sticker');
      return;
    }

    try {
      let stickerIds: string[] = bundle?.stickerIds || [];

      if (files.length > 0) {
        const uploadPromises = files.map(async (file) => {
          const arrayBuffer = await file.arrayBuffer();
          const uint8Array = new Uint8Array(arrayBuffer);
          const blob = ExternalBlob.fromBytes(uint8Array).withUploadProgress((percentage) => {
            setUploadProgress((prev) => ({ ...prev, [file.name]: percentage }));
          });
          await blob.getBytes();
          return blob.getDirectURL();
        });

        stickerIds = await Promise.all(uploadPromises);
      }

      const bundleData = {
        id,
        name,
        description,
        price: BigInt(price),
        stickerIds,
      };

      if (isEditing) {
        await updateBundle.mutateAsync(bundleData);
        toast.success('Bundle updated successfully');
      } else {
        await createBundle.mutateAsync(bundleData);
        toast.success('Bundle created successfully');
      }

      onSuccess?.();
    } catch (error) {
      toast.error(isEditing ? 'Failed to update bundle' : 'Failed to create bundle', {
        description: error instanceof Error ? error.message : 'Please try again.',
      });
    }
  };

  const isPending = createBundle.isPending || updateBundle.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="id">Bundle ID</Label>
        <Input
          id="id"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="unique-bundle-id"
          disabled={isEditing || isPending}
          className="rounded-lg"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">Bundle Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Cute Animals Bundle"
          disabled={isPending}
          className="rounded-lg"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="A collection of adorable animal stickers..."
          disabled={isPending}
          className="rounded-lg min-h-[100px]"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="price">Price ($)</Label>
        <Input
          id="price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="9.99"
          min="0"
          step="0.01"
          disabled={isPending}
          className="rounded-lg"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="stickers">Sticker Images</Label>
        <div className="border-2 border-dashed border-fun-accent rounded-lg p-6 text-center hover:bg-fun-pink/5 transition-colors">
          <input
            id="stickers"
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            disabled={isPending}
            className="hidden"
          />
          <label htmlFor="stickers" className="cursor-pointer">
            <Upload className="w-12 h-12 mx-auto mb-3 text-fun-purple" />
            <p className="text-sm text-gray-600">Click to upload sticker images</p>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB each</p>
          </label>
        </div>

        {files.length > 0 && (
          <div className="space-y-2 mt-4">
            {files.map((file, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-fun-pink/5 rounded-lg">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-700">{file.name}</p>
                  {uploadProgress[file.name] !== undefined && (
                    <Progress value={uploadProgress[file.name]} className="mt-2 h-2" />
                  )}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(index)}
                  disabled={isPending}
                  className="rounded-full"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="w-full bg-gradient-to-r from-fun-pink to-fun-purple hover:from-fun-purple hover:to-fun-pink text-white rounded-full py-6 text-lg"
      >
        {isPending ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            {isEditing ? 'Updating...' : 'Creating...'}
          </>
        ) : isEditing ? (
          'Update Bundle'
        ) : (
          'Create Bundle'
        )}
      </Button>
    </form>
  );
}
