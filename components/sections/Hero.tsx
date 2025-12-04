"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import ThreeScene from "@/components/ThreeScene";
import FloatingShapes from "@/components/FloatingShapes";
import Text3D from "@/components/Text3D";

export default function Hero() {
    const [text, setText] = useState("");
    const fullText = "Creative Developer & Designer";

    useEffect(() => {
        let index = 0;
        const timer = setInterval(() => {
            if (index <= fullText.length) {
                setText(fullText.slice(0, index));
                index++;
            } else {
                clearInterval(timer);
            }
        }, 100);

        return () => clearInterval(timer);
    }, []);

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* 3D Background */}
            <ThreeScene>
                <FloatingShapes />
                <Text3D text="AGUNG" position={[0, 0, 0]} />
            </ThreeScene>

            {/* Content Overlay */}
            <div className="relative z-10 text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h1 className="text-7xl md:text-9xl font-bold mb-6 text-glow">
                        AGUNG
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="glass rounded-2xl px-8 py-4 inline-block"
                >
                    <p className="text-xl md:text-2xl text-cyan-neon font-mono">
                        {text}
                        <span className="animate-pulse">|</span>
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="mt-12"
                >
                    <a
                        href="#about"
                        className="cursor-hover inline-block glass-strong px-8 py-4 rounded-full text-lg font-semibold hover:glow-cyan transition-all duration-300"
                    >
                        Explore My Work
                    </a>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 border-2 border-cyan-neon rounded-full flex justify-center p-2">
                    <motion.div
                        className="w-1 h-2 bg-cyan-neon rounded-full"
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
            </motion.div>

            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black pointer-events-none" />
        </section>
    );
}
