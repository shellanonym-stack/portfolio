"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/lib/constants";
import { useInView } from "react-intersection-observer";
import Image from "next/image";

export default function About() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <section id="about" ref={ref} className="min-h-screen py-20 px-4 relative">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-5xl md:text-6xl font-bold mb-16 text-center text-glow"
                >
                    About Me
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Profile Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="glass-strong rounded-3xl p-8"
                    >
                        <div className="mb-6">
                            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-cyan-neon to-cyan-glow p-1">
                                <div className="w-full h-full rounded-full overflow-hidden relative">
                                    <Image
                                        src="/assets/profile/profile.png"
                                        alt="Agung Profile"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </div>

                        <h3 className="text-2xl font-bold mb-4 text-cyan-neon">Hi, I&apos;m Agung</h3>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            A passionate creative developer and designer specializing in crafting immersive digital experiences.
                            I blend cutting-edge web technologies with stunning visual design to bring ideas to life.
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            With expertise in 3D graphics, modern frameworks, and user-centric design,
                            I create websites and applications that don&apos;t just function—they captivate.
                        </p>
                    </motion.div>

                    {/* Skills Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <h3 className="text-3xl font-bold mb-8 text-cyan-neon">Skills & Expertise</h3>
                        <div className="space-y-6">
                            {SKILLS.map((skill, index) => (
                                <motion.div
                                    key={skill.name}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={inView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                                >
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm font-semibold">{skill.name}</span>
                                        <span className="text-sm text-cyan-neon">{skill.level}%</span>
                                    </div>
                                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-cyan-neon to-cyan-glow"
                                            initial={{ width: 0 }}
                                            animate={inView ? { width: `${skill.level}%` } : {}}
                                            transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Timeline */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="mt-16"
                >
                    <h3 className="text-3xl font-bold mb-8 text-center text-cyan-neon">Experience</h3>
                    <div className="space-y-6">
                        {[
                            { year: "2020 - 2025", title: "Digital Marketer", desc: "Digital Marketing Naga Komodo" },
                            { year: "2022 - 2025", title: "Design Graphics", desc: "Design Graphics Brand identity" },
                            { year: "2025 - present", title: "Frontend Developer", desc: "Crafted beautiful user interfaces" },
                        ].map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -30 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
                                className="glass rounded-2xl p-6 border-l-4 border-cyan-neon hover:glow-cyan transition-all cursor-hover"
                            >
                                <p className="text-cyan-neon text-sm mb-2">{exp.year}</p>
                                <h4 className="text-xl font-bold mb-1">{exp.title}</h4>
                                <p className="text-gray-400">{exp.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
