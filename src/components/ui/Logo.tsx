"use client";

import { motion } from "framer-motion";

export const Logo = () => {
    return (
        <div className="relative w-12 h-12 flex items-center justify-center cursor-pointer group perspective-1000">
            {/* Outer Hexagon / Shield Container */}
            <motion.svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 z-10"
            >
                <motion.path
                    d="M24 2L44 12V36L24 46L4 36V12L24 2Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-white/20 group-hover:text-cyan-500/50 transition-colors duration-500"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                />

                {/* Rotating ring effect on hover */}
                <motion.circle
                    cx="24"
                    cy="24"
                    r="20"
                    stroke="url(#gradient)"
                    strokeWidth="1"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    strokeDasharray="10 10"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                </defs>
            </motion.svg>

            {/* Inner VS Monogram */}
            <motion.svg
                width="28"
                height="28"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="z-20 relative"
            >
                {/* V Shape */}
                <motion.path
                    d="M6 10L20 34L34 10"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="group-hover:stroke-cyan-400 transition-colors duration-300 drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]"
                />

                {/* S Shape - stylized horizontal cut */}
                <motion.path
                    d="M10 20H30"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="text-white/50 group-hover:text-cyan-200 transition-colors duration-300"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: 1.2 }}
                />
            </motion.svg>

            {/* Core Glow */}
            <motion.div
                className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
            />
        </div>
    );
};
