"use client";

import { motion } from "framer-motion";
import { Cpu, Code, Database, Globe, Layers, Layout, Terminal, Workflow } from "lucide-react";
import { CardContainer, CardBody, CardItem } from "./ui/3d-card";

// Custom minimal icons for missing ones
const ServerIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
);
const ContainerIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
);
const GitBranchIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path></svg>
);

const skills = {
    "Languages": [
        { name: "JavaScript", icon: <Code className="w-4 h-4" /> },
        { name: "Python", icon: <Terminal className="w-4 h-4" /> },
        { name: "Java", icon: <Cpu className="w-4 h-4" /> },
        { name: "TypeScript", icon: <Code className="w-4 h-4" /> },
        { name: "HTML5", icon: <Layout className="w-4 h-4" /> },
        { name: "CSS3", icon: <Layout className="w-4 h-4" /> }
    ],
    "Frameworks & Libs": [
        { name: "Node.js", icon: <ServerIcon className="w-4 h-4" /> },
        { name: "Express.js", icon: <Globe className="w-4 h-4" /> },
        { name: "React", icon: <Code className="w-4 h-4" /> },
        { name: "Next.js", icon: <Layers className="w-4 h-4" /> },
        { name: "Redux", icon: <Workflow className="w-4 h-4" /> },
        { name: "Tailwind", icon: <Layout className="w-4 h-4" /> }
    ],
    "Tools & Platforms": [
        { name: "Docker", icon: <ContainerIcon className="w-4 h-4" /> },
        { name: "Git", icon: <GitBranchIcon className="w-4 h-4" /> },
        { name: "CI/CD", icon: <Workflow className="w-4 h-4" /> },
        { name: "REST APIs", icon: <Globe className="w-4 h-4" /> },
        { name: "MongoDB", icon: <Database className="w-4 h-4" /> },
        { name: "PostgreSQL", icon: <Database className="w-4 h-4" /> }
    ]
};

export default function Skills() {
    return (
        <section id="skills" className="py-32 bg-zinc-950 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.08)_0%,transparent_70%)]" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-20 flex flex-col items-center text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 mb-6 tracking-tight">
                        Technical Arsenal
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent rounded-full opacity-50"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {Object.entries(skills).map(([category, categorySkills], index) => (
                        <CardContainer key={index} className="inter-var w-full h-full">
                            <CardBody className="bg-zinc-900/40 relative group/card dark:hover:shadow-2xl dark:hover:shadow-cyan-500/[0.1] border-white/[0.1] w-full h-[400px] rounded-xl p-8 border transition-all duration-300 backdrop-blur-sm hover:border-cyan-500/30">
                                {/* Decorative Corner */}
                                <div className="absolute top-0 right-0 w-8 h-8 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                                    <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-cyan-500" />
                                </div>

                                <CardItem
                                    translateZ="50"
                                    className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4 w-full tracking-tight"
                                >
                                    {category}
                                </CardItem>

                                <div className="flex flex-wrap gap-3">
                                    {categorySkills.map((skill, i) => (
                                        <CardItem
                                            translateZ="40"
                                            key={i}
                                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5 text-zinc-300 hover:bg-cyan-500/20 hover:border-cyan-500/30 hover:text-white hover:scale-105 transition-all duration-300 cursor-default"
                                        >
                                            <span className="text-cyan-500/80">{skill.icon}</span>
                                            <span className="font-medium text-sm tracking-wide">{skill.name}</span>
                                        </CardItem>
                                    ))}
                                </div>
                            </CardBody>
                        </CardContainer>
                    ))}
                </div>
            </div>
        </section>
    );
}
