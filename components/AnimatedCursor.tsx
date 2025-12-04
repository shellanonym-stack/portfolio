"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function AnimatedCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        let particleId = 0;

        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);

            // Add particle trail
            if (Math.random() > 0.8) {
                const newParticle = {
                    id: particleId++,
                    x: e.clientX,
                    y: e.clientY,
                };
                setParticles(prev => [...prev.slice(-10), newParticle]);
            }
        };

        const handleMouseOver = (e: Event) => {
            const target = e.target as HTMLElement;
            if (
                target.tagName === "A" ||
                target.tagName === "BUTTON" ||
                target.classList.contains("cursor-hover")
            ) {
                setIsHovering(true);
            }
        };

        const handleMouseOut = (e: Event) => {
            const target = e.target as HTMLElement;
            if (
                target.tagName === "A" ||
                target.tagName === "BUTTON" ||
                target.classList.contains("cursor-hover")
            ) {
                setIsHovering(false);
            }
        };

        window.addEventListener("mousemove", moveCursor);
        document.addEventListener("mouseover", handleMouseOver);
        document.addEventListener("mouseout", handleMouseOut);

        // Cleanup particles
        const interval = setInterval(() => {
            setParticles(prev => prev.slice(-8));
        }, 100);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            document.removeEventListener("mouseover", handleMouseOver);
            document.removeEventListener("mouseout", handleMouseOut);
            clearInterval(interval);
        };
    }, [cursorX, cursorY]);

    return (
        <>
            {/* Main cursor dot */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                }}
            >
                <motion.div
                    className="relative -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-neon"
                    animate={{
                        width: isHovering ? 40 : 12,
                        height: isHovering ? 40 : 12,
                        opacity: isHovering ? 0.6 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                />
            </motion.div>

            {/* Particle trail */}
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="fixed top-0 left-0 pointer-events-none z-[9998] w-1 h-1 rounded-full bg-cyan-neon"
                    initial={{ x: particle.x, y: particle.y, opacity: 1, scale: 1 }}
                    animate={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ translateX: "-50%", translateY: "-50%" }}
                />
            ))}
        </>
    );
}
