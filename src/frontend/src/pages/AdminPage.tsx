import { useState } from 'react';
import { useGetAllBundles, useDeleteBundle } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import BundleForm from '../components/BundleForm';
import { Loader2, Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { StickerBundle } from '../backend';

export default function AdminPage() {
  const { data: bundles, isLoading } = useGetAllBundles();
  const deleteBundle = useDeleteBundle();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingBundle, setEditingBundle] = useState<StickerBundle | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this bundle?')) return;

    try {
      await deleteBundle.mutateAsync(id);
      toast.success('Bundle deleted successfully');
    } catch (error) {
      toast.error('Failed to delete bundle', {
        description: error instanceof Error ? error.message : 'Please try again.',
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="bg-white/95 backdrop-blur-sm border-4 border-fun-accent shadow-2xl">
        <CardHeader className="bg-gradient-to-br from-fun-pink/20 to-fun-purple/20">
          <div className="flex items-center justify-between">
            <CardTitle className="text-3xl font-bold text-gray-800">Manage Sticker Bundles</CardTitle>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-fun-pink to-fun-purple hover:from-fun-purple hover:to-fun-pink text-white rounded-full px-6">
                  <Plus className="w-5 h-5 mr-2" />
                  Create Bundle
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold">Create New Bundle</DialogTitle>
                </DialogHeader>
                <BundleForm onSuccess={() => setIsCreateDialogOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-12 h-12 animate-spin text-fun-purple" />
            </div>
          ) : bundles && bundles.length > 0 ? (
            <div className="rounded-xl border-2 border-fun-accent overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-fun-pink/10 to-fun-purple/10">
                    <TableHead className="font-bold">ID</TableHead>
                    <TableHead className="font-bold">Name</TableHead>
                    <TableHead className="font-bold">Description</TableHead>
                    <TableHead className="font-bold">Price</TableHead>
                    <TableHead className="font-bold">Stickers</TableHead>
                    <TableHead className="font-bold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bundles.map((bundle) => (
                    <TableRow key={bundle.id} className="hover:bg-fun-pink/5">
                      <TableCell className="font-mono text-sm">{bundle.id}</TableCell>
                      <TableCell className="font-semibold">{bundle.name}</TableCell>
                      <TableCell className="max-w-xs truncate">{bundle.description}</TableCell>
                      <TableCell className="font-bold text-fun-purple">${Number(bundle.price)}</TableCell>
                      <TableCell>{bundle.stickerIds.length}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Dialog
                            open={editingBundle?.id === bundle.id}
                            onOpenChange={(open) => !open && setEditingBundle(null)}
                          >
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setEditingBundle(bundle)}
                                className="rounded-full border-2 border-fun-purple hover:bg-fun-purple/10"
                              >
                                <Pencil className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle className="text-2xl font-bold">Edit Bundle</DialogTitle>
                              </DialogHeader>
                              <BundleForm bundle={bundle} onSuccess={() => setEditingBundle(null)} />
                            </DialogContent>
                          </Dialog>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(bundle.id)}
                            disabled={deleteBundle.isPending}
                            className="rounded-full border-2 border-red-500 hover:bg-red-50 text-red-600"
                          >
                            {deleteBundle.isPending ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No bundles created yet.</p>
              <Button
                onClick={() => setIsCreateDialogOpen(true)}
                className="bg-gradient-to-r from-fun-pink to-fun-purple hover:from-fun-purple hover:to-fun-pink text-white rounded-full"
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Your First Bundle
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
