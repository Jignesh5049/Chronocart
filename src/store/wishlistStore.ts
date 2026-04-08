import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface WishlistState {
    items: string[];
    addItem: (productId: string) => void;
    removeItem: (productId: string) => void;
    toggleItem: (productId: string) => void;
    isWishlisted: (productId: string) => boolean;
    clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            items: [],

            addItem: (productId) => {
                set((state) => ({
                    items: state.items.includes(productId) ? state.items : [...state.items, productId],
                }));
            },

            removeItem: (productId) => {
                set((state) => ({
                    items: state.items.filter((id) => id !== productId),
                }));
            },

            toggleItem: (productId) => {
                const { isWishlisted, addItem, removeItem } = get();
                if (isWishlisted(productId)) {
                    removeItem(productId);
                } else {
                    addItem(productId);
                }
            },

            isWishlisted: (productId) => get().items.includes(productId),

            clearWishlist: () => set({ items: [] }),
        }),
        {
            name: 'chronocart-wishlist',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
