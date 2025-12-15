"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { Logo } from './ui/Logo';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/50 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="hover:opacity-80 transition-opacity">
                    <Logo />
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                    <Link href="#about" className="hover:text-primary transition-colors">About</Link>
                    <Link href="#experience" className="hover:text-primary transition-colors">Experience</Link>
                    <Link href="#projects" className="hover:text-primary transition-colors">Projects</Link>
                    <Link href="#skills" className="hover:text-primary transition-colors">Skills</Link>
                    <Link href="#contact" className="hover:text-primary transition-colors">Contact</Link>
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        <Github size={20} />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href="mailto:vinaysharma31681@gmail.com" className="hover:text-primary transition-colors">
                        <Mail size={20} />
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-white hover:text-cyan-400 transition-colors p-2"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Navigation Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "100vh" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden fixed inset-0 bg-black/95 z-40 pt-24 px-6"
                    >
                        <div className="flex flex-col space-y-8 text-2xl font-light">
                            <Link href="#about" onClick={() => setIsOpen(false)} className="hover:text-cyan-400 transition-colors">About</Link>
                            <Link href="#experience" onClick={() => setIsOpen(false)} className="hover:text-cyan-400 transition-colors">Experience</Link>
                            <Link href="#projects" onClick={() => setIsOpen(false)} className="hover:text-cyan-400 transition-colors">Projects</Link>
                            <Link href="#skills" onClick={() => setIsOpen(false)} className="hover:text-cyan-400 transition-colors">Skills</Link>
                            <Link href="#contact" onClick={() => setIsOpen(false)} className="hover:text-cyan-400 transition-colors">Contact</Link>

                            <div className="flex gap-8 pt-8 border-t border-white/10">
                                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white">
                                    <Github size={24} />
                                </a>
                                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white">
                                    <Linkedin size={24} />
                                </a>
                                <a href="mailto:vinaysharma31681@gmail.com" className="text-zinc-400 hover:text-white">
                                    <Mail size={24} />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
