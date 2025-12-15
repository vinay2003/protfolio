"use client";

import { motion } from "framer-motion";
import { BentoGrid, BentoGridItem } from "./ui/bento-grid";
import { Code, Globe, Layers, Server, Terminal } from "lucide-react";
import Image from "next/image";

export default function About() {
    const items = [
        {
            title: "Full-Stack Development",
            description: "Building scalable web applications using the MERN stack (MongoDB, Express, React, Node.js).",
            header: (
                <div className="relative flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden group/image">
                    <Image
                        src="/full-stack.png"
                        alt="Full Stack Development"
                        fill
                        className="object-cover opacity-80 group-hover/bento:opacity-100 transition-opacity duration-300 group-hover/image:scale-105 transition-transform"
                    />
                </div>
            ),
            icon: <Globe className="h-4 w-4 text-neutral-500" />,
        },
        {
            title: "System Design",
            description: "Architecting efficient, resilient systems with microservices and cloud technologies.",
            header: (
                <div className="relative flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden group/image">
                    <Image
                        src="/system-design.png"
                        alt="System Design"
                        fill
                        className="object-cover opacity-80 group-hover/bento:opacity-100 transition-opacity duration-300 group-hover/image:scale-105 transition-transform"
                    />
                </div>
            ),
            icon: <Layers className="h-4 w-4 text-neutral-500" />,
        },
        {
            title: "Backend Engineering",
            description: "Developing robust APIs and optimizing database performance for high-traffic platforms.",
            header: (
                <div className="relative flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden group/image">
                    <Image
                        src="/backend.png"
                        alt="Backend Engineering"
                        fill
                        className="object-cover opacity-80 group-hover/bento:opacity-100 transition-opacity duration-300 group-hover/image:scale-105 transition-transform"
                    />
                </div>
            ),
            icon: <Server className="h-4 w-4 text-neutral-500" />,
        },
        {
            title: "Experience",
            description: "2+ Years of professional experience delivering high-impact solutions.",
            header: (
                <div className="flex flex-1 w-full h-full min-h-[6rem] items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10 relative overflow-hidden group/image">
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover/bento:opacity-100 transition-opacity duration-500" />
                    <span className="text-4xl font-bold text-white z-10 group-hover/image:scale-110 transition-transform duration-300">2+ Yrs</span>
                </div>
            ),
            icon: <Terminal className="h-4 w-4 text-neutral-500" />,
        },
        {
            title: "Tech Stack",
            description: "Proficient in React, Next.js, Node.js, and modern tools like Docker and Git.",
            header: (
                <div className="relative flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden group/image">
                    <Image
                        src="/tech-stack.png"
                        alt="Tech Stack"
                        fill
                        className="object-cover opacity-80 group-hover/bento:opacity-100 transition-opacity duration-300 group-hover/image:scale-105 transition-transform"
                    />
                </div>
            ),
            icon: <Code className="h-4 w-4 text-neutral-500" />,
        },
    ];

    return (
        <section id="about" className="py-24 bg-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-6">
                        About Me
                    </h2>
                    <div className="h-1 w-20 bg-primary rounded-full mb-8"></div>
                    <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed">
                        I am a <span className="text-white font-medium">Software Engineer</span> passionate about building software that matters. With expertise in full-stack development, I create digital experiences that are not only functional but also visually stunning.
                    </p>
                </motion.div>

                <BentoGrid className="max-w-7xl mx-auto">
                    {items.map((item, i) => (
                        <BentoGridItem
                            key={i}
                            title={item.title}
                            description={item.description}
                            header={item.header}
                            icon={item.icon}
                            className={i === 3 || i === 6 ? "md:col-span-2" : ""}
                        />
                    ))}
                </BentoGrid>
            </div>
        </section>
    );
}
