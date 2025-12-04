"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";

export default function FloatingShapes() {
    const sphere1 = useRef<Mesh>(null);
    const sphere2 = useRef<Mesh>(null);
    const box1 = useRef<Mesh>(null);
    const torus1 = useRef<Mesh>(null);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();

        if (sphere1.current) {
            sphere1.current.position.y = Math.sin(time * 0.5) * 0.5;
            sphere1.current.rotation.x += 0.01;
            sphere1.current.rotation.y += 0.01;
        }

        if (sphere2.current) {
            sphere2.current.position.y = Math.cos(time * 0.3) * 0.3;
            sphere2.current.rotation.x -= 0.005;
            sphere2.current.rotation.z += 0.005;
        }

        if (box1.current) {
            box1.current.position.y = Math.sin(time * 0.4 + 1) * 0.4;
            box1.current.rotation.x += 0.008;
            box1.current.rotation.y += 0.008;
            box1.current.rotation.z += 0.008;
        }

        if (torus1.current) {
            torus1.current.position.y = Math.cos(time * 0.6 + 2) * 0.6;
            torus1.current.rotation.x += 0.012;
            torus1.current.rotation.y += 0.006;
        }
    });

    return (
        <group>
            {/* Sphere 1 - Top Right */}
            <mesh ref={sphere1} position={[3, 2, -2]}>
                <sphereGeometry args={[0.5, 32, 32]} />
                <meshStandardMaterial
                    color="#00FFFF"
                    emissive="#00FFFF"
                    emissiveIntensity={0.5}
                    roughness={0.3}
                    metalness={0.8}
                    wireframe
                />
            </mesh>

            {/* Sphere 2 - Bottom Left */}
            <mesh ref={sphere2} position={[-3, -1, -3]}>
                <sphereGeometry args={[0.3, 32, 32]} />
                <meshStandardMaterial
                    color="#00DDDD"
                    emissive="#00DDDD"
                    emissiveIntensity={0.4}
                    roughness={0.4}
                    metalness={0.7}
                    wireframe
                />
            </mesh>

            {/* Box - Left Side */}
            <mesh ref={box1} position={[-2, 0, -2]}>
                <boxGeometry args={[0.6, 0.6, 0.6]} />
                <meshStandardMaterial
                    color="#00FFFF"
                    emissive="#00FFFF"
                    emissiveIntensity={0.3}
                    roughness={0.2}
                    metalness={0.9}
                    wireframe
                />
            </mesh>

            {/* Torus - Right Side */}
            <mesh ref={torus1} position={[2, -2, -1]}>
                <torusGeometry args={[0.4, 0.15, 16, 32]} />
                <meshStandardMaterial
                    color="#00FFFF"
                    emissive="#00FFFF"
                    emissiveIntensity={0.4}
                    roughness={0.3}
                    metalness={0.8}
                    wireframe
                />
            </mesh>
        </group>
    );
}
