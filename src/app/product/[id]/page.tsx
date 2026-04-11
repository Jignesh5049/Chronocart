import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProductById, getRelatedProducts, products } from '@/data/products';
import ProductDetailClient from './ProductDetailClient';

interface Props {
    params: { id: string };
}

export async function generateStaticParams() {
    return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const product = getProductById(params.id);
    if (!product) return {};
    return {
        title: `${product.name} — ${product.collection} Collection`,
        description: product.description,
        openGraph: {
            title: product.name,
            description: product.description,
            images: [{ url: product.images[0], width: 800, height: 800, alt: product.name }],
        },
    };
}

export default function ProductPage({ params }: Props) {
    const product = getProductById(params.id);
    if (!product) notFound();
    const related = getRelatedProducts(product);

    return <ProductDetailClient product={product} relatedProducts={related} />;
}
