
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import React, { useRef } from "react";

const experiences = [
    {
        company: "C-Zentrix",
        location: "Gurugram, Haryana, India",
        timeline: [
            {
                role: "Software Engineer",
                period: "Jul 2025 - Present",
                type: "Full-time",
                description: [
                    "Contributing to AI-driven contact center solutions used across India, APAC, and Middle East.",
                    "Collaborated on backend automation, dashboard modules, and voice/AI-integrated solutions.",
                    "Participated in code reviews, CI/CD deployment, and performance optimization."
                ]
            }
        ]
    },
    {
        company: "Befog AW Technologies",
        location: "India",
        timeline: [
            {
                role: "Software Developer Engineer",
                period: "Apr 2025 - Jun 2025",
                type: "Full-time",
                description: [
                    "Developed 3+ full-stack projects, enhancing operational efficiency for clients by 15–20%.",
                    "Led frontend and backend development, creating responsive, scalable, and maintainable applications.",
                    "Managed cross-functional teams in Agile/Scrum environment for timely project delivery.",
                    "Engaged directly with clients to gather requirements and iterate on feedback."
                ]
            },
            {
                role: "Associate Software Engineer",
                period: "Apr 2024 - Apr 2025",
                type: "Hybrid",
                description: [
                    "Designed and implemented internal tools for business process automation.",
                    "Improved web application performance by optimizing frontend and backend components.",
                    "Collaborated in cross-team projects, ensuring smooth communication and project quality."
                ]
            }
        ]
    },
    {
        company: "Hindalco Industries Limited",
        location: "Renukut, Uttar Pradesh, India",
        timeline: [
            {
                role: "Software Developer",
                period: "Jun 2022 - Jul 2022",
                type: "Internship",
                description: [
                    "Built responsive web components using Tailwind CSS, HTML, and JS.",
                    "Contributed to cross-browser compatible and scalable design implementations."
                ]
            }
        ]
    }
];

export default function Experience() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section id="experience" ref={ref} className="py-32 bg-zinc-950 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,0.05)_0%,transparent_50%)]" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-20 flex flex-col items-center text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 mb-6 tracking-tight">
                        Professional Experience
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent rounded-full opacity-50"></div>
                </motion.div>

                <div className="relative border-l border-white/10 ml-3 md:ml-6 space-y-12">
                    {/* Animated Scroll Line */}
                    <motion.div
                        style={{ height: lineHeight }}
                        className="absolute left-[-1px] top-0 w-[2px] bg-gradient-to-b from-cyan-500/50 via-cyan-500 to-cyan-500/50 origin-top shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                    />

                    {experiences.map((companyDetails, index) => (
                        <div key={index} className="relative pl-8 md:pl-12 group">
                            {/* Dot on timeline */}
                            <div className="absolute -left-[5px] top-8 h-2.5 w-2.5 rounded-full bg-cyan-500 border border-cyan-400 group-hover:scale-150 group-hover:shadow-[0_0_10px_#06b6d4] transition-all duration-300 z-10" />

                            <div className="w-full bg-zinc-900/40 relative group/card border-white/[0.1] rounded-xl p-8 border backdrop-blur-sm hover:border-cyan-500/30 transition-all duration-300">
                                {/* Tech decorative corners */}
                                <div className="absolute top-0 right-0 w-8 h-8 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none">
                                    <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-cyan-500" />
                                </div>
                                <div className="absolute bottom-0 left-0 w-8 h-8 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none">
                                    <div className="absolute bottom-0 left-0 w-2 h-2 border-l border-b border-cyan-500" />
                                </div>

                                {/* Company Header */}
                                <div className="mb-8 border-b border-white/5 pb-4">
                                    <div className="text-2xl font-bold text-white group-hover/card:text-cyan-400 transition-colors duration-300 tracking-tight">
                                        {companyDetails.company}
                                    </div>
                                    <div className="text-sm text-zinc-500 font-mono mt-1">
                                        {companyDetails.location}
                                    </div>
                                </div>

                                <div className="space-y-10">
                                    {companyDetails.timeline.map((role, roleIndex) => (
                                        <div key={roleIndex} className="relative">
                                            {/* Connecting line for multiple roles */}
                                            {roleIndex !== companyDetails.timeline.length - 1 && (
                                                <div className="absolute left-0 top-8 bottom-0 w-[1px] bg-white/5" />
                                            )}

                                            <div className="flex flex-col md:flex-row md:items-start justify-between mb-4 gap-4">
                                                <div>
                                                    <div className="text-xl font-semibold text-zinc-200">
                                                        {role.role}
                                                    </div>
                                                    <div className="text-xs text-zinc-500 font-medium uppercase tracking-widest mt-1">
                                                        {role.type}
                                                    </div>
                                                </div>
                                                <div className="px-4 py-1.5 text-xs font-bold text-cyan-300 bg-cyan-500/10 rounded-full border border-cyan-500/20 w-fit tracking-wider uppercase whitespace-nowrap">
                                                    {role.period}
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                {role.description.map((item, i) => (
                                                    <div
                                                        key={i}
                                                        className="text-zinc-400 flex items-start gap-3 text-sm md:text-base leading-relaxed pl-2"
                                                    >
                                                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-600 shrink-0 group-hover/card:bg-cyan-400 transition-colors" />
                                                        <span>{item}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

