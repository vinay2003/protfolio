"use client";

import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';

import { Logo } from './ui/Logo';

export default function Navbar() {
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

                <div className="flex items-center gap-4">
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
            </div>
        </nav>
    );
}
