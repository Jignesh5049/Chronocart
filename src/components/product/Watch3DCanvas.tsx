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
        const s = now.getSeconds() + now.getMilliseconds() / 1000;
        const m = now.getMinutes() + s / 60;
        const h = (now.getHours() % 12) + m / 60;

        if (secondHandRef.current) secondHandRef.current.rotation.y = -(s / 60) * Math.PI * 2;
        if (minuteHandRef.current) minuteHandRef.current.rotation.y = -(m / 60) * Math.PI * 2;
        if (hourHandRef.current) hourHandRef.current.rotation.y = -(h / 12) * Math.PI * 2;
    });

    const goldMat = { color: '#c9a55c', metalness: 0.88, roughness: 0.14 };
    const caseMat = { color: '#d4b26a', metalness: 0.9, roughness: 0.12 };

    return (
        <group ref={groupRef} rotation={[0.15, 0, 0]}>
            <mesh castShadow receiveShadow>
                <cylinderGeometry args={[1.42, 1.42, 0.46, 72]} />
                <meshStandardMaterial {...caseMat} />
            </mesh>

            <mesh position={[0, 0.24, 0]}>
                <torusGeometry args={[1.42, 0.04, 16, 72]} />
                <meshStandardMaterial color="#e0c37e" metalness={0.95} roughness={0.08} />
            </mesh>
            <mesh position={[0, -0.24, 0]}>
                <torusGeometry args={[1.42, 0.04, 16, 72]} />
                <meshStandardMaterial color="#e0c37e" metalness={0.95} roughness={0.08} />
            </mesh>

            <mesh position={[0, 0.26, 0]}>
                <torusGeometry args={[1.38, 0.1, 16, 72]} />
                <meshStandardMaterial color="#dfc27a" metalness={0.92} roughness={0.1} />
            </mesh>

            <mesh position={[0, 0.235, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[1.28, 72]} />
                <meshStandardMaterial color="#f7f5f0" roughness={0.28} metalness={0.05} />
            </mesh>

            <mesh position={[0, 0.237, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[1.1, 1.27, 72]} />
                <meshStandardMaterial color="#eae4d8" roughness={0.32} />
            </mesh>

            {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i * 30 * Math.PI) / 180;
                const isMain = i % 3 === 0;
                const r = 1.15;
                return (
                    <mesh
                        key={i}
                        position={[Math.sin(angle) * r, 0.245, -Math.cos(angle) * r]}
                        rotation={[Math.PI / 2, 0, -angle]}
                    >
                        <boxGeometry args={[isMain ? 0.04 : 0.025, isMain ? 0.18 : 0.1, 0.008]} />
                        <meshStandardMaterial color="#0d131a" roughness={0.35} />
                    </mesh>
                );
            })}

            <mesh position={[-0.62, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.17, 0.22, 36]} />
                <meshStandardMaterial color={accentColor} opacity={0.35} transparent roughness={0.35} />
            </mesh>
            <mesh position={[0.62, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.17, 0.22, 36]} />
                <meshStandardMaterial color="#0d131a" opacity={0.25} transparent roughness={0.35} />
            </mesh>

            <group ref={hourHandRef}>
                <mesh position={[0, 0.255, -0.28]} rotation={[Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.07, 0.56, 0.01]} />
                    <meshStandardMaterial color="#0d131a" roughness={0.28} metalness={0.25} />
                </mesh>
            </group>

            <group ref={minuteHandRef}>
                <mesh position={[0, 0.262, -0.42]} rotation={[Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.05, 0.84, 0.01]} />
                    <meshStandardMaterial color="#0d131a" roughness={0.25} metalness={0.3} />
                </mesh>
            </group>

            <group ref={secondHandRef}>
                <mesh position={[0, 0.268, -0.48]} rotation={[Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.018, 0.96, 0.008]} />
                    <meshStandardMaterial color={accentColor} roughness={0.2} metalness={0.5} />
                </mesh>
                <mesh position={[0, 0.268, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
                    <boxGeometry args={[0.025, 0.38, 0.008]} />
                    <meshStandardMaterial color={accentColor} roughness={0.2} metalness={0.5} />
                </mesh>
            </group>

            <mesh position={[0, 0.275, 0]}>
                <cylinderGeometry args={[0.07, 0.07, 0.015, 32]} />
                <meshStandardMaterial {...goldMat} />
            </mesh>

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

            <mesh position={[1.55, 0.03, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.1, 0.1, 0.3, 20]} />
                <meshStandardMaterial {...caseMat} />
            </mesh>
            <mesh position={[1.55, 0.03, 0]} rotation={[0, 0, Math.PI / 2]}>
                <torusGeometry args={[0.1, 0.025, 8, 20]} />
                <meshStandardMaterial {...goldMat} />
            </mesh>

            {[
                [-0.5, -1.45, 0.2],
                [0.5, -1.45, -0.2],
                [-0.5, 1.45, -0.2],
                [0.5, 1.45, 0.2],
            ].map(([x, z, rotY], i) => (
                <mesh key={i} position={[x, 0, z]} rotation={[0, rotY, 0]}>
                    <boxGeometry args={[0.9, 0.4, 0.18]} />
                    <meshStandardMaterial color="#b89448" metalness={0.8} roughness={0.2} />
                </mesh>
            ))}

            {[-2.5, 2.5].map((z) => (
                <group key={z}>
                    <mesh position={[0, 0, z]}>
                        <boxGeometry args={[0.85, 0.36, 2.1]} />
                        <meshStandardMaterial color="#2a211c" roughness={0.88} />
                    </mesh>
                    {[-0.32, 0.32].map((x) => (
                        <mesh key={x} position={[x, 0.19, z]}>
                            <boxGeometry args={[0.012, 0.002, 2.08]} />
                            <meshStandardMaterial color="#8c6d2c" roughness={0.85} />
                        </mesh>
                    ))}
                </group>
            ))}

            <mesh position={[0, 0, 3.68]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.28, 0.045, 8, 20]} />
                <meshStandardMaterial {...goldMat} />
            </mesh>
            <mesh position={[0, 0, 3.64]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.035, 0.035, 0.6, 12]} />
                <meshStandardMaterial {...goldMat} />
            </mesh>
        </group>
    );
}

function Scene({ accentColor }: { accentColor: string }) {
    return (
        <>
            <ambientLight intensity={0.55} />
            <directionalLight
                position={[5, 8, 5]}
                intensity={1.35}
                castShadow
                shadow-mapSize-width={1024}
                shadow-mapSize-height={1024}
            />
            <directionalLight position={[-5, 4, -3]} intensity={0.4} color="#ffffff" />
            <pointLight position={[0, 6, 0]} intensity={0.5} color="#fff7e6" />
            <spotLight position={[0, 10, 2]} angle={0.4} penumbra={0.8} intensity={0.8} castShadow />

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
                autoRotateSpeed={0.6}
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
