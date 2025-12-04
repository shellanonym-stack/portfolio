"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { Mesh } from "three";

interface Text3DProps {
    text: string;
    position?: [number, number, number];
}

export default function Text3D({ text, position = [0, 0, 0] }: Text3DProps) {
    const textRef = useRef<Mesh>(null);

    useFrame((state) => {
        if (textRef.current) {
            const time = state.clock.getElapsedTime();
            textRef.current.rotation.y = Math.sin(time * 0.3) * 0.1;
            textRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.1;
        }
    });

    return (
        <Text
            ref={textRef}
            position={position}
            fontSize={1.2}
            color="#00FFFF"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#000000"
        >
            {text}
            <meshStandardMaterial
                color="#00FFFF"
                emissive="#00FFFF"
                emissiveIntensity={0.6}
                metalness={0.8}
                roughness={0.2}
            />
        </Text>
    );
}
