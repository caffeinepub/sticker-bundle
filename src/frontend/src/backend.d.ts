import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Cart {
    items: Array<CartItem>;
}
export interface CartItem {
    quantity: bigint;
    bundleId: string;
}
export interface StickerBundle {
    id: string;
    name: string;
    description: string;
    stickerIds: Array<string>;
    price: bigint;
}
export interface backendInterface {
    addToCart(bundleId: string, quantity: bigint): Promise<void>;
    checkout(): Promise<void>;
    createBundle(id: string, name: string, description: string, price: bigint, stickerIds: Array<string>): Promise<void>;
    deleteBundle(id: string): Promise<void>;
    getAllBundles(): Promise<Array<StickerBundle>>;
    getBundle(id: string): Promise<StickerBundle | null>;
    updateBundle(id: string, name: string, description: string, price: bigint, stickerIds: Array<string>): Promise<void>;
    viewCart(): Promise<Cart>;
}
