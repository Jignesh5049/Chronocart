'use client';

import dynamic from 'next/dynamic';
import { RotateCcw } from 'lucide-react';

type Watch3DCanvasProps = {
    accentColor: string;
};

const Watch3DCanvas = dynamic<Watch3DCanvasProps>(
    () => import('@/components/product/Watch3DCanvas').then((mod) => mod.default),
    {
        ssr: false,
        loading: () => (
            <div className="w-full h-full flex flex-col items-center justify-center bg-luxury-cream rounded-2xl">
                <div className="w-10 h-10 border-2 border-luxury-beige border-t-luxury-gold-dark rounded-full animate-spin mb-4" />
                <p className="font-sans text-[11px] tracking-[0.25em] uppercase text-luxury-taupe">
                    Loading 3D Model
                </p>
            </div>
        ),
    }
);

interface Watch3DViewerProps {
    accentColor?: string;
}

export default function Watch3DViewer({ accentColor = '#c9a55c' }: Watch3DViewerProps) {
    return (
        <div className="relative w-full h-[500px] rounded-2xl overflow-hidden bg-luxury-cream border border-luxury-beige">
            <Watch3DCanvas accentColor={accentColor} />

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
                <div className="flex items-center gap-2 bg-white/85 backdrop-blur-md rounded-full px-5 py-2 border border-luxury-beige shadow-card">
                    <RotateCcw size={13} className="text-luxury-taupe" />
                    <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-luxury-taupe whitespace-nowrap">
                        Drag to rotate · Scroll to zoom
                    </span>
                </div>
            </div>

            <div className="absolute top-5 left-5 z-10 pointer-events-none">
                <div className="bg-white/85 backdrop-blur-md rounded-xl px-4 py-2 border border-luxury-beige shadow-card">
                    <p className="font-sans text-[9px] tracking-[0.25em] uppercase text-luxury-taupe">Interactive</p>
                    <p className="font-serif text-sm text-luxury-navy">360° Preview</p>
                </div>
            </div>
        </div>
    );
}
