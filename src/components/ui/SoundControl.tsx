"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export const SoundControl = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const toggleAudio = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                audioRef.current.play().then(() => {
                    setIsPlaying(true);
                }).catch((error) => {
                    console.error("Audio playback failed:", error);
                    setIsPlaying(false);
                });
            }
        }
    };

    useEffect(() => {
        // Create audio instance
        audioRef.current = new Audio("/audio/ambient.mp3"); // Expecting file in public/audio/
        audioRef.current.loop = true;
        audioRef.current.volume = 0.4;

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        }
    }, []);

    return (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
            <button
                onClick={toggleAudio}
                className="group flex items-center gap-2 p-2.5 rounded-full bg-zinc-900/50 backdrop-blur-md border border-white/10 hover:border-cyan-500/50 transition-all duration-300"
            >
                {/* Visualizer Bars */}
                <div className="flex items-end gap-[3px] h-4">
                    {[1, 2, 3, 4].map((bar) => (
                        <motion.div
                            key={bar}
                            className="w-1 bg-cyan-400 rounded-full"
                            animate={{
                                height: isPlaying ? [6, 16, 6] : 4,
                                opacity: isPlaying ? 1 : 0.5,
                            }}
                            transition={{
                                duration: 0.8,
                                repeat: Infinity,
                                repeatType: "reverse",
                                delay: bar * 0.1,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </div>

                <span className="sr-only">Toggle Sound</span>
            </button>
            <span className={`text-xs font-mono font-medium tracking-widest uppercase transition-all duration-300 ${isPlaying ? "text-cyan-400 opacity-100" : "text-zinc-500 opacity-0 w-0 overflow-hidden"}`}>
                Sound On
            </span>
        </div>
    );
};
