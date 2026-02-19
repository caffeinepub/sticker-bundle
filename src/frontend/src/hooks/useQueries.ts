import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { StickerBundle, Cart } from '../backend';

export function useGetAllBundles() {
  const { actor, isFetching } = useActor();

  return useQuery<StickerBundle[]>({
    queryKey: ['bundles'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBundles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetBundle(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<StickerBundle | null>({
    queryKey: ['bundle', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBundle(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateBundle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      name,
      description,
      price,
      stickerIds,
    }: {
      id: string;
      name: string;
      description: string;
      price: bigint;
      stickerIds: string[];
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createBundle(id, name, description, price, stickerIds);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bundles'] });
    },
  });
}

export function useUpdateBundle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      name,
      description,
      price,
      stickerIds,
    }: {
      id: string;
      name: string;
      description: string;
      price: bigint;
      stickerIds: string[];
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateBundle(id, name, description, price, stickerIds);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['bundles'] });
      queryClient.invalidateQueries({ queryKey: ['bundle', variables.id] });
    },
  });
}

export function useDeleteBundle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.deleteBundle(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bundles'] });
    },
  });
}

export function useViewCart() {
  const { actor, isFetching } = useActor();

  return useQuery<Cart>({
    queryKey: ['cart'],
    queryFn: async () => {
      if (!actor) return { items: [] };
      return actor.viewCart();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddToCart() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ bundleId, quantity }: { bundleId: string; quantity: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addToCart(bundleId, quantity);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

export function useCheckout() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.checkout();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}
