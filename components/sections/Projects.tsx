"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { PROJECTS } from "@/lib/constants";
import { useInView } from "react-intersection-observer";

export default function Projects() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const [hoveredId, setHoveredId] = useState<number | null>(null);

    return (
        <section id="projects" ref={ref} className="min-h-screen py-20 px-4 relative">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-5xl md:text-6xl font-bold mb-4 text-center text-glow"
                >
                    Featured Projects
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-center text-gray-400 mb-16 text-lg"
                >
                    Showcasing my latest work and creative experiments
                </motion.p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROJECTS.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                            onMouseEnter={() => setHoveredId(project.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            className="cursor-hover group"
                        >
                            <motion.div
                                className="glass-strong rounded-3xl p-6 h-full relative overflow-hidden"
                                animate={{
                                    rotateX: hoveredId === project.id ? 5 : 0,
                                    rotateY: hoveredId === project.id ? 5 : 0,
                                    scale: hoveredId === project.id ? 1.05 : 1,
                                }}
                                transition={{ duration: 0.3 }}
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                {/* Project Image Placeholder */}
                                <div className="w-full h-48 bg-gradient-to-br from-cyan-neon/20 to-cyan-glow/20 rounded-2xl mb-4 flex items-center justify-center text-6xl">
                                    🚀
                                </div>

                                {/* Project Info */}
                                <h3 className="text-2xl font-bold mb-2 text-cyan-neon">{project.title}</h3>
                                <p className="text-gray-400 mb-4">{project.description}</p>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.techStack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs px-3 py-1 bg-cyan-neon/10 border border-cyan-neon/30 rounded-full text-cyan-neon"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Glow Effect */}
                                {hoveredId === project.id && (
                                    <div className="absolute inset-0 glow-cyan rounded-3xl pointer-events-none" />
                                )}
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
