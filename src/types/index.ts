export interface WatchSpecifications {
    movement: string;
    caseMaterial: string;
    caseSize: string;
    caseThickness: string;
    waterResistance: string;
    crystal: string;
    bracelet: string;
    powerReserve: string;
    functions: string[];
    frequency: string;
    jewels: string;
    caliber: string;
}

export interface Review {
    id: string;
    author: string;
    avatar?: string;
    rating: number;
    date: string;
    title: string;
    content: string;
    verified: boolean;
}

export type ProductCategory = 'mens' | 'womens' | 'sport' | 'classic' | 'limited';

export interface Product {
    id: string;
    name: string;
    collection: string;
    tagline: string;
    price: number;
    originalPrice?: number;
    description: string;
    longDescription: string;
    images: string[];
    category: ProductCategory;
    features: string[];
    specifications: WatchSpecifications;
    rating: number;
    reviewCount: number;
    reviews: Review[];
    inStock: boolean;
    stockCount?: number;
    isNew?: boolean;
    isBestseller?: boolean;
    isLimited?: boolean;
    badge?: string;
    relatedIds?: string[];
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface FilterState {
    category: string[];
    priceRange: [number, number];
    sortBy: 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'rating';
    search: string;
}
