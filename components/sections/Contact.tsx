"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SOCIAL_LINKS } from "@/lib/constants";
import { useInView } from "react-intersection-observer";
import confetti from "canvas-confetti";

export default function Contact() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const [copied, setCopied] = useState(false);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(SOCIAL_LINKS.email);
        setCopied(true);

        // Confetti effect
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#00FFFF", "#00DDDD", "#FFFFFF"],
        });

        setTimeout(() => setCopied(false), 2000);
    };

    const socialIcons = [
        { name: "GitHub", url: SOCIAL_LINKS.github, icon: "💻" },
        { name: "Behance", url: SOCIAL_LINKS.behance, icon: "🎨" },
        { name: "Instagram", url: SOCIAL_LINKS.instagram, icon: "📸" },
    ];

    return (
        <section id="contact" ref={ref} className="min-h-screen py-20 px-4 relative flex items-center">
            <div className="max-w-4xl mx-auto w-full">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-5xl md:text-6xl font-bold mb-4 text-center text-glow"
                >
                    Let&apos;s Connect
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-center text-gray-400 mb-16 text-lg"
                >
                    Have a project in mind? Let&apos;s create something amazing together.
                </motion.p>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Email Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="glass-strong rounded-3xl p-8 cursor-hover"
                        onClick={handleCopyEmail}
                    >
                        <div className="text-center">
                            <div className="text-6xl mb-4">📧</div>
                            <h3 className="text-2xl font-bold mb-2 text-cyan-neon">Email Me</h3>
                            <p className="text-gray-400 mb-4">{SOCIAL_LINKS.email}</p>
                            <button className="glass px-6 py-2 rounded-full hover:glow-cyan transition-all">
                                {copied ? "Copied! 🎉" : "Copy Email"}
                            </button>
                        </div>
                    </motion.div>

                    {/* Location Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="glass-strong rounded-3xl p-8"
                    >
                        <div className="text-center">
                            <div className="text-6xl mb-4">🌍</div>
                            <h3 className="text-2xl font-bold mb-2 text-cyan-neon">Location</h3>
                            <p className="text-gray-400 mb-4">Based in Indonesia</p>
                            <p className="text-sm text-gray-500">Available for remote work worldwide</p>
                        </div>
                    </motion.div>
                </div>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-12"
                >
                    <h3 className="text-2xl font-bold mb-6 text-center text-cyan-neon">Follow Me</h3>
                    <div className="flex justify-center gap-6">
                        {socialIcons.map((social, index) => (
                            <motion.a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, scale: 0 }}
                                animate={inView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                className="glass w-20 h-20 rounded-2xl flex items-center justify-center text-4xl hover:glow-cyan transition-all cursor-hover"
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </div>
                </motion.div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="mt-16 text-center text-gray-500 text-sm"
                >
                    <p>© 2025 Agung. All rights reserved.</p>
                </motion.div>
            </div>
        </section>
    );
}
