'use client';

import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Preload } from '@react-three/drei';
import * as THREE from 'three';

function WatchModel({ accentColor }: { accentColor: string }) {
    const groupRef = useRef<THREE.Group>(null);
    const secondHandRef = useRef<THREE.Group>(null);
    const minuteHandRef = useRef<THREE.Group>(null);
    const hourHandRef = useRef<THREE.Group>(null);

    useFrame(() => {
        const now = new Date();
        const ms = now.getMilliseconds() / 1000;
        const s = now.getSeconds() + ms;
        const m = now.getMinutes() + s / 60;
        const h = (now.getHours() % 12) + m / 60;

        if (secondHandRef.current) {
            secondHandRef.current.rotation.y = -(s / 60) * Math.PI * 2;
        }
        if (minuteHandRef.current) {
            minuteHandRef.current.rotation.y = -(m / 60) * Math.PI * 2;
        }
        if (hourHandRef.current) {
            hourHandRef.current.rotation.y = -(h / 12) * Math.PI * 2;
        }
    });

    const goldMat = {
        color: '#c9a96e',
        metalness: 0.88,
        roughness: 0.12,
    };
    const caseMat = {
        color: '#d4aa70',
        metalness: 0.9,
        roughness: 0.1,
    };

    return (
        <group ref={groupRef} rotation={[0.15, 0, 0]}>
            {/* === WATCH CASE === */}
            <mesh castShadow receiveShadow>
                <cylinderGeometry args={[1.42, 1.42, 0.46, 72]} />
                <meshStandardMaterial {...caseMat} />
            </mesh>

            {/* Case side chamfer (top ring) */}
            <mesh position={[0, 0.24, 0]}>
                <torusGeometry args={[1.42, 0.04, 16, 72]} />
                <meshStandardMaterial color="#e8c878" metalness={0.95} roughness={0.05} />
            </mesh>
            {/* Case side chamfer (bottom ring) */}
            <mesh position={[0, -0.24, 0]}>
                <torusGeometry args={[1.42, 0.04, 16, 72]} />
                <meshStandardMaterial color="#e8c878" metalness={0.95} roughness={0.05} />
            </mesh>

            {/* === BEZEL === */}
            <mesh position={[0, 0.26, 0]}>
                <torusGeometry args={[1.38, 0.1, 16, 72]} />
                <meshStandardMaterial color="#f0d490" metalness={0.92} roughness={0.08} />
            </mesh>

            {/* === DIAL FACE === */}
            <mesh position={[0, 0.235, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[1.28, 72]} />
                <meshStandardMaterial color="#fffff8" roughness={0.25} metalness={0.05} />
            </mesh>

            {/* Dial texture ring */}
            <mesh position={[0, 0.237, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[1.1, 1.27, 72]} />
                <meshStandardMaterial color="#f5f0e0" roughness={0.3} />
            </mesh>

            {/* === HOUR MARKERS === */}
            {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i * 30 * Math.PI) / 180;
                const isMain = i % 3 === 0;
                const r = 1.15;
                const x = Math.sin(angle) * r;
                const z = -Math.cos(angle) * r;
                return (
                    <mesh
                        key={i}
                        position={[x, 0.245, z]}
                        rotation={[Math.PI / 2, 0, -angle]}
                    >
                        <boxGeometry args={[isMain ? 0.04 : 0.025, isMain ? 0.18 : 0.1, 0.008]} />
                        <meshStandardMaterial color="#1a0f0f" roughness={0.4} />
                    </mesh>
                );
            })}

            {/* === BRAND TEXT - simulated with thin bar === */}
            <mesh position={[0, 0.242, -0.35]}>
                <boxGeometry args={[0.55, 0.007, 0.02]} />
                <meshStandardMaterial color="#1a0f0f" roughness={0.5} opacity={0.7} transparent />
            </mesh>
            <mesh position={[0, 0.242, -0.45]}>
                <boxGeometry args={[0.3, 0.005, 0.015]} />
                <meshStandardMaterial color="#1a0f0f" roughness={0.5} opacity={0.4} transparent />
            </mesh>

            {/* === CHRONOGRAPH SUB-DIALS === */}
            {/* 9 o'clock sub-dial */}
            <mesh position={[-0.62, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.17, 0.22, 36]} />
                <meshStandardMaterial color={accentColor} opacity={0.2} transparent roughness={0.4} />
            </mesh>
            <mesh position={[-0.62, 0.241, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.17, 36]} />
                <meshStandardMaterial color={accentColor} opacity={0.08} transparent roughness={0.5} />
            </mesh>

            {/* 3 o'clock sub-dial */}
            <mesh position={[0.62, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.17, 0.22, 36]} />
                <meshStandardMaterial color="#d5f3d8" opacity={0.25} transparent roughness={0.4} />
            </mesh>
            <mesh position={[0.62, 0.241, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.17, 36]} />
                <meshStandardMaterial color="#d5f3d8" opacity={0.08} transparent roughness={0.5} />
            </mesh>

            {/* === WATCH HANDS === */}
            {/* Hour hand */}
            <group ref={hourHandRef} position={[0, 0, 0]}>
                <mesh position={[0, 0.255, -0.28]} rotation={[Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.07, 0.56, 0.01]} />
                    <meshStandardMaterial color="#2d2020" roughness={0.3} metalness={0.2} />
                </mesh>
                <mesh position={[0, 0.255, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.07, 0.2, 0.01]} />
                    <meshStandardMaterial color="#2d2020" roughness={0.3} opacity={0.4} transparent />
                </mesh>
            </group>

            {/* Minute hand */}
            <group ref={minuteHandRef} position={[0, 0, 0]}>
                <mesh position={[0, 0.262, -0.42]} rotation={[Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.05, 0.84, 0.01]} />
                    <meshStandardMaterial color="#1a0f0f" roughness={0.25} metalness={0.25} />
                </mesh>
                <mesh position={[0, 0.262, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.05, 0.28, 0.01]} />
                    <meshStandardMaterial color="#1a0f0f" roughness={0.25} opacity={0.35} transparent />
                </mesh>
            </group>

            {/* Second hand */}
            <group ref={secondHandRef} position={[0, 0, 0]}>
                {/* Long tail */}
                <mesh position={[0, 0.268, -0.48]} rotation={[Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.018, 0.96, 0.008]} />
                    <meshStandardMaterial color={accentColor} roughness={0.2} />
                </mesh>
                {/* Short counterbalance */}
                <mesh position={[0, 0.268, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.025, 0.38, 0.008]} />
                    <meshStandardMaterial color={accentColor} roughness={0.2} />
                </mesh>
            </group>

            {/* === CENTER JEWEL === */}
            <mesh position={[0, 0.275, 0]}>
                <cylinderGeometry args={[0.07, 0.07, 0.015, 32]} />
                <meshStandardMaterial {...goldMat} />
            </mesh>
            <mesh position={[0, 0.283, 0]}>
                <cylinderGeometry args={[0.04, 0.04, 0.01, 32]} />
                <meshStandardMaterial color="#f5e4aa" metalness={0.95} roughness={0.05} />
            </mesh>

            {/* === SAPPHIRE CRYSTAL (glass) === */}
            <mesh position={[0, 0.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[1.28, 72]} />
                <meshPhysicalMaterial
                    transparent
                    opacity={0.06}
                    roughness={0}
                    metalness={0}
                    transmission={0.96}
                    thickness={0.5}
                    ior={1.5}
                    reflectivity={0.5}
                />
            </mesh>

            {/* === CROWN === */}
            <mesh position={[1.55, 0.03, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.1, 0.1, 0.3, 20]} />
                <meshStandardMaterial {...caseMat} />
            </mesh>
            {/* Crown knurl ring */}
            <mesh position={[1.55, 0.03, 0]} rotation={[0, 0, Math.PI / 2]}>
                <torusGeometry args={[0.1, 0.025, 8, 20]} />
                <meshStandardMaterial {...goldMat} />
            </mesh>

            {/* === LUGS === */}
            {/* Top-left lug */}
            <mesh position={[-0.5, 0, -1.45]} rotation={[0, 0.2, 0]}>
                <boxGeometry args={[0.9, 0.4, 0.18]} />
                <meshStandardMaterial color="#b8903e" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* Top-right lug */}
            <mesh position={[0.5, 0, -1.45]} rotation={[0, -0.2, 0]}>
                <boxGeometry args={[0.9, 0.4, 0.18]} />
                <meshStandardMaterial color="#b8903e" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* Bottom-left lug */}
            <mesh position={[-0.5, 0, 1.45]} rotation={[0, -0.2, 0]}>
                <boxGeometry args={[0.9, 0.4, 0.18]} />
                <meshStandardMaterial color="#b8903e" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* Bottom-right lug */}
            <mesh position={[0.5, 0, 1.45]} rotation={[0, 0.2, 0]}>
                <boxGeometry args={[0.9, 0.4, 0.18]} />
                <meshStandardMaterial color="#b8903e" metalness={0.8} roughness={0.2} />
            </mesh>

            {/* === LEATHER STRAP === */}
            {/* Top strap */}
            <mesh position={[0, 0, -2.5]}>
                <boxGeometry args={[0.85, 0.36, 2.1]} />
                <meshStandardMaterial color="#8B3A00" roughness={0.92} />
            </mesh>
            {/* Top strap stitch lines */}
            {[-0.32, 0.32].map((x) => (
                <mesh key={x} position={[x, 0.19, -2.5]}>
                    <boxGeometry args={[0.012, 0.002, 2.08]} />
                    <meshStandardMaterial color="#c4843f" roughness={0.9} opacity={0.8} transparent />
                </mesh>
            ))}

            {/* Bottom strap */}
            <mesh position={[0, 0, 2.5]}>
                <boxGeometry args={[0.85, 0.36, 2.1]} />
                <meshStandardMaterial color="#8B3A00" roughness={0.92} />
            </mesh>
            {[-0.32, 0.32].map((x) => (
                <mesh key={x} position={[x, 0.19, 2.5]}>
                    <boxGeometry args={[0.012, 0.002, 2.08]} />
                    <meshStandardMaterial color="#c4843f" roughness={0.9} opacity={0.8} transparent />
                </mesh>
            ))}

            {/* === BUCKLE === */}
            <mesh position={[0, 0, 3.68]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.28, 0.045, 8, 20]} />
                <meshStandardMaterial {...goldMat} />
            </mesh>
            <mesh position={[0, 0, 3.64]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.035, 0.035, 0.6, 12]} />
                <meshStandardMaterial {...goldMat} />
            </mesh>

            {/* Shadow plane */}
            <mesh position={[0, -0.68, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <planeGeometry args={[8, 8]} />
                <meshStandardMaterial color="#f3c7c7" opacity={0} transparent />
            </mesh>
        </group>
    );
}

function Scene({ accentColor }: { accentColor: string }) {
    return (
        <>
            {/* Lighting */}
            <ambientLight intensity={0.5} />
            <directionalLight
                position={[5, 8, 5]}
                intensity={1.4}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
            />
            <directionalLight position={[-5, 4, -3]} intensity={0.4} color="#ffffff" />
            <pointLight position={[0, 6, 0]} intensity={0.6} color={accentColor} />
            <pointLight position={[-4, 2, 4]} intensity={0.3} color="#d5f3d8" />
            <spotLight
                position={[0, 10, 2]}
                angle={0.4}
                penumbra={0.8}
                intensity={0.8}
                castShadow
            />

            <Suspense fallback={null}>
                <WatchModel accentColor={accentColor} />
                <Environment preset="studio" />
            </Suspense>

            <OrbitControls
                enablePan={false}
                minDistance={4.5}
                maxDistance={12}
                maxPolarAngle={Math.PI * 0.75}
                minPolarAngle={Math.PI * 0.1}
                autoRotate
                autoRotateSpeed={0.7}
                enableDamping
                dampingFactor={0.05}
            />

            <Preload all />
        </>
    );
}

interface Watch3DCanvasProps {
    accentColor: string;
}

export default function Watch3DCanvas({ accentColor }: Watch3DCanvasProps) {
    return (
        <Canvas
            camera={{ position: [0, 4, 8], fov: 42 }}
            shadows
            dpr={[1, 2]}
            className="w-full h-full"
            style={{ background: 'transparent' }}
        >
            <Scene accentColor={accentColor} />
        </Canvas>
    );
}
