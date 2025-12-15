"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { WavyBackground } from "./ui/wavy-background";
import { Spotlight } from "./ui/Spotlight";
import { TypewriterEffect } from "./ui/typewriter-effect";
import { SparklesCore } from "./ui/sparkles";
import { MagicButton } from "./ui/magic-button";
import { TextGenerateEffect } from "./ui/text-generate-effect";

export default function Hero() {
    return (
        <WavyBackground
            className="max-w-4xl mx-auto pb-40"
            colors={["#22d3ee", "#0891b2", "#06b6d4", "#ec4899", "#8b5cf6"]}
            blur={10}
            speed="fast"
            waveWidth={50}
            backgroundFill="#09090b" // zinc-950
        >
            <div className="absolute inset-0 z-0 pointer-events-none">
                <SparklesCore
                    id="tsparticlesfullpage"
                    background="transparent"
                    minSize={0.6}
                    maxSize={1.4}
                    particleDensity={100}
                    className="w-full h-full"
                    particleColor="#FFFFFF"
                />
            </div>
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
                <motion.div
                    initial={{ opacity: 0.0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 0.3,
                        duration: 0.8,
                        ease: "easeInOut",
                    }}
                    className="relative flex flex-col gap-4 items-center justify-center"
                >
                    <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

                    <div className="mb-4">
                        <div className="inline-block px-3 py-1 text-xs font-medium tracking-wider text-white border border-white/20 rounded-full bg-white/5 uppercase backdrop-blur-sm">
                            Available for work
                        </div>
                    </div>

                    <div className="w-full px-4">
                        <TextGenerateEffect words="Vinay Sharma" className="text-center text-4xl sm:text-5xl md:text-7xl font-bold dark:text-white text-white" />
                    </div>

                    <div className="py-4 max-w-2xl text-center px-4">
                        <TypewriterEffect
                            className="font-extralight text-sm sm:text-base md:text-2xl text-zinc-300"
                            cursorClassName="bg-cyan-500"
                            words={[
                                { text: "Software", className: "text-white font-semibold" },
                                { text: "Engineer", className: "text-white font-semibold" },
                                { text: "building", className: "hidden sm:inline-block" },
                                { text: "scalable", className: "hidden sm:inline-block" },
                                { text: "web", className: "hidden sm:inline-block" },
                                { text: "applications.", className: "hidden sm:inline-block" },
                            ]}
                        />
                        <p className="sm:hidden text-xs text-zinc-400 mt-2">building scalable web applications.</p>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-4">
                        <a href="#projects">
                            <MagicButton
                                title="Show my work"
                                icon={<ArrowRight className="ml-2" size={18} />}
                                position="right"
                            />
                        </a>
                        <a href="/resume.pdf" download="Vinay_Sharma_Resume.pdf">
                            <MagicButton
                                title="Download CV"
                                icon={<Download className="mr-2" size={18} />}
                                position="left"
                                otherClasses="bg-slate-950/50"
                            />
                        </a>
                    </div>
                </motion.div>
            </div>
        </WavyBackground>
    );
}
