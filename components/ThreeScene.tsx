"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, ReactNode } from "react";

interface ThreeSceneProps {
    children: ReactNode;
    className?: string;
}

export default function ThreeScene({ children, className = "" }: ThreeSceneProps) {
    return (
        <div className={`absolute inset-0 ${className}`}>
            <Canvas
                camera={{ position: [0, 0, 5], fov: 75 }}
                gl={{
                    alpha: true,
                    antialias: true,
                    powerPreference: "high-performance"
                }}
                dpr={[1, 2]}
            >
                <Suspense fallback={null}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} color="#00FFFF" />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00DDDD" />
                    {children}
                </Suspense>
            </Canvas>
        </div>
    );
}
