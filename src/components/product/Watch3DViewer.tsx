'use client';

import dynamic from 'next/dynamic';
import { RotateCcw } from 'lucide-react';

type Watch3DCanvasProps = {
    accentColor: string;
};

// Dynamically import Three.js components to prevent SSR issues
const Watch3DCanvas = dynamic<Watch3DCanvasProps>(
    () => import('@/components/product/Watch3DCanvas').then((mod) => mod.default),
    {
        ssr: false,
        loading: () => (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-luxury-cream to-luxury-rose/20 rounded-3xl">
                <div className="w-14 h-14 border-2 border-luxury-pink/40 border-t-luxury-pink rounded-full animate-spin mb-4" />
                <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-luxury-dark/40">
                    Loading 3D Model
                </p>
            </div>
        ),
    }
);

interface Watch3DViewerProps {
    accentColor?: string;
}

export default function Watch3DViewer({ accentColor = '#ffb7c5' }: Watch3DViewerProps) {
    return (
        <div className="relative w-full h-[500px] rounded-3xl overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-luxury-cream via-white to-luxury-rose/20 rounded-3xl" />

            {/* Inner glow */}
            <div className="absolute inset-0 rounded-3xl"
                style={{
                    background: 'radial-gradient(ellipse at 50% 30%, rgba(255,183,197,0.15) 0%, transparent 70%)',
                }}
            />

            {/* 3D Canvas */}
            <Watch3DCanvas accentColor={accentColor} />

            {/* Instructions overlay */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10">
                <div className="flex items-center gap-2 bg-white/70 backdrop-blur-md rounded-full px-5 py-2.5 border border-luxury-rose/30 shadow-glass">
                    <RotateCcw size={13} className="text-luxury-dark/50" />
                    <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-luxury-dark/50">
                        Drag to rotate · Scroll to zoom
                    </span>
                </div>
            </div>

            {/* Label */}
            <div className="absolute top-5 left-5 z-10">
                <div className="bg-white/70 backdrop-blur-md rounded-2xl px-4 py-2.5 border border-luxury-rose/30 shadow-glass">
                    <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-luxury-dark/40 mb-0.5">Interactive</p>
                    <p className="font-serif text-sm text-luxury-dark">360° Viewer</p>
                </div>
            </div>
        </div>
    );
}
