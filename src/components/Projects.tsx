"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { CardContainer, CardBody, CardItem } from "./ui/3d-card";

const projects = [
    {
        title: "Modeweltjob",
        association: "Befog AW Technologies",
        tech: ["Next.js", "Tailwind CSS", "Neon DB", "Prisma", "GSAP"],
        description: "Exclusive digital platform empowering fashion professionals. Connects talent with top brands through a verified hiring portal. Features real-time trend access, freelance/full-time listings, and a recruiter dashboard.",
        links: {
            demo: "#",
            code: "#"
        }
    },
    {
        title: "Lego House Architects",
        association: "Befog AW Technologies",
        tech: ["React.js", "GSAP", "Framer Motion", "Tailwind"],
        description: "A cutting-edge construction website showcasing innovative architectural designs. deeply interactive experience with smooth transitions and high-performance animations.",
        links: {
            demo: "#",
            code: "#"
        }
    },
    {
        title: "Lazarev Website Clone",
        association: "GLA University",
        tech: ["HTML5", "CSS3", "JavaScript", "GSAP"],
        description: "Enhanced recreation of the award-winning Lazarev agency website. Features complex scroll animations, responsive layout, and custom interactive elements powered by GSAP.",
        links: {
            demo: "#",
            code: "#"
        }
    },
    {
        title: "Prescripto (Doctor App)",
        association: "Personal Project",
        tech: ["React.js", "Node.js", "Tailwind CSS", "MongoDB"],
        description: "Interactive doctor appointment booking platform solving wait-time inefficiencies. Enables users to check doctor availability, book specific time slots, and manage medical appointments seamlessly.",
        links: {
            demo: "#",
            code: "#"
        }
    },
    {
        title: "Virtual Mouse & Voice Control",
        association: "GLA University",
        tech: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
        description: "AI-powered system enabling touchless computer interaction via hand gestures and voice commands. Utilizes computer vision for accurate tracking, offering an accessible alternative to traditional input devices.",
        links: {
            demo: "#",
            code: "https://github.com/vinay2003/AI-Virtual-Mouse-And-Voice-Control"
        }
    },
    {
        title: "Diabetes Prediction System",
        association: "GLA University",
        tech: ["Python", "Scikit-Learn", "Pandas", "NumPy"],
        description: "Early diabetes detection system combining Support Vector Machines, Logistic Regression, and KNN. Achieves high accuracy in risk assessment to support healthcare decision-making.",
        links: {
            demo: "#",
            code: "https://github.com/vinay2003/DiabetesPrediction"
        }
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 md:py-32 bg-zinc-950 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)]" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-20 flex flex-col items-center text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 mb-6 tracking-tight">
                        Featured Projects
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent rounded-full opacity-50"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <CardContainer key={index} className="inter-var w-full h-full">
                            <CardBody className="bg-zinc-900/40 relative group/card dark:hover:shadow-2xl dark:hover:shadow-cyan-500/[0.1] border-white/[0.1] w-full h-full rounded-xl p-6 border transition-all duration-300 backdrop-blur-sm hover:border-cyan-500/30 flex flex-col">
                                {/* Minimalist Glow Corner */}
                                <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none">
                                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-cyan-500/20 to-transparent rounded-tr-xl" />
                                </div>

                                <CardItem
                                    translateZ="50"
                                    className="text-xl font-bold text-white mb-2 tracking-tight group-hover/card:text-cyan-400 transition-colors"
                                >
                                    {project.title}
                                </CardItem>
                                <CardItem
                                    as="p"
                                    translateZ="60"
                                    className="text-cyan-500/80 text-[10px] font-mono uppercase tracking-widest mb-4"
                                >
                                    {project.association}
                                </CardItem>

                                <CardItem
                                    as="p"
                                    translateZ="40"
                                    className="text-zinc-400 text-sm leading-relaxed mb-6 flex-grow"
                                >
                                    {project.description}
                                </CardItem>

                                <div className="mt-auto">
                                    <CardItem translateZ="30" className="flex flex-wrap gap-2 mb-6">
                                        {project.tech.map((tech, i) => (
                                            <span key={i} className="px-2 py-1 text-[10px] font-medium text-zinc-300 bg-white/5 rounded-full border border-white/5 shadow-sm">
                                                {tech}
                                            </span>
                                        ))}
                                    </CardItem>

                                    <div className="flex justify-between items-center pt-4 border-t border-white/5">
                                        <CardItem
                                            translateZ={20}
                                            as="a"
                                            href={project.links.code}
                                            className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-400 hover:text-white flex items-center gap-2 transition-colors hover:bg-white/5"
                                        >
                                            <Github size={14} /> Code
                                        </CardItem>
                                        <CardItem
                                            translateZ={20}
                                            as="a"
                                            href={project.links.demo}
                                            className="px-4 py-2 rounded-lg bg-white text-black text-xs font-bold hover:bg-cyan-500 hover:text-white transition-all duration-300 shadow-md hover:shadow-cyan-500/20"
                                        >
                                            <ExternalLink size={14} className="inline mr-1" /> Demo
                                        </CardItem>
                                    </div>
                                </div>
                            </CardBody>
                        </CardContainer>
                    ))}
                </div>
            </div>
        </section>
    );
}
