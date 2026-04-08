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
    colorOptions?: string[];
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

export interface WishlistItem {
    productId: string;
    addedAt: string;
}

export interface CheckoutFormData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    cardNumber: string;
    cardExpiry: string;
    cardCVC: string;
    cardName: string;
}

export interface NavItem {
    label: string;
    href: string;
    children?: { label: string; href: string }[];
}

export interface Testimonial {
    id: string;
    author: string;
    role: string;
    avatar: string;
    content: string;
    rating: number;
    watch: string;
}
