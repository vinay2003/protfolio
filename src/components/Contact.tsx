"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Phone, CheckCircle } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setStatus("success");
                setFormData({ name: "", email: "", message: "" });
            } else {
                setStatus("error");
                setTimeout(() => setStatus("idle"), 3000);
            }
        } catch (error) {
            console.error(error);
            setStatus("error");
            setTimeout(() => setStatus("idle"), 3000);
        }
    };

    return (
        <section id="contact" className="py-20 md:py-32 bg-zinc-950 relative overflow-hidden border-t border-white/5">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[500px] h-[500px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-20 flex flex-col items-center text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 mb-6 tracking-tight">
                        Get In Touch
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent rounded-full opacity-50"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-24 relative">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-bold text-white mb-6">Let&apos;s Collaborate</h3>
                        <p className="text-lg text-zinc-400 leading-relaxed mb-12 border-l-2 border-cyan-500/30 pl-6">
                            I am currently available for new opportunities. Whether you have a question about my stack or just want to ping me, I&apos;ll respond as soon as possible.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center gap-6 group">
                                <div className="h-14 w-14 rounded-2xl bg-zinc-900/80 border border-white/10 flex items-center justify-center text-cyan-500 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-all duration-300 backdrop-blur-sm">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <div className="text-xs text-zinc-500 uppercase tracking-widest font-mono mb-1">Email</div>
                                    <a href="mailto:vinaysharma31681@gmail.com" className="text-zinc-300 hover:text-white transition-colors text-lg font-medium">vinaysharma31681@gmail.com</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group">
                                <div className="h-14 w-14 rounded-2xl bg-zinc-900/80 border border-white/10 flex items-center justify-center text-cyan-500 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-all duration-300 backdrop-blur-sm">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <div className="text-xs text-zinc-500 uppercase tracking-widest font-mono mb-1">Phone</div>
                                    <a href="tel:+919616981292" className="text-zinc-300 hover:text-white transition-colors text-lg font-medium">+91 9616981292</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group">
                                <div className="h-14 w-14 rounded-2xl bg-zinc-900/80 border border-white/10 flex items-center justify-center text-white group-hover:border-white/50 group-hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <div className="text-xs text-zinc-500 uppercase tracking-widest font-mono mb-1">Location</div>
                                    <div className="text-zinc-300 text-lg font-medium">Gurugram, Haryana, India</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="p-8 rounded-2xl bg-zinc-900/40 border border-white/10 relative overflow-hidden group backdrop-blur-sm shadow-xl"
                    >
                        {/* Minimal Glow */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-2xl -translate-y-1/2 translate-x-1/2 rounded-full pointer-events-none" />

                        <AnimatePresence mode="wait">
                            {status === "success" ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.5, type: "spring" }}
                                    className="absolute inset-0 z-20 flex flex-col items-center justify-center p-8 bg-zinc-950/90 backdrop-blur-xl rounded-2xl border border-white/10"
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 10 }}
                                        className="h-20 w-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6"
                                    >
                                        <CheckCircle className="text-green-500 w-10 h-10" />
                                    </motion.div>
                                    <motion.h3
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                        className="text-2xl font-bold text-white mb-2"
                                    >
                                        Message Sent!
                                    </motion.h3>
                                    <motion.p
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 }}
                                        className="text-zinc-400 text-center mb-8"
                                    >
                                        Thank you for connecting! I&apos;ll get back to you soon.
                                    </motion.p>
                                    <motion.button
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                        onClick={() => setStatus("idle")}
                                        className="px-6 py-2 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform"
                                    >
                                        Send another
                                    </motion.button>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                    <div className="group/input">
                                        <label className="block text-sm font-medium text-zinc-400 mb-2 group-focus-within/input:text-cyan-400 transition-colors">Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            required
                                            disabled={status === "submitting"}
                                            className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 text-white transition-all duration-300 placeholder:text-zinc-800 disabled:opacity-50"
                                            placeholder="Enter your name"
                                        />
                                    </div>
                                    <div className="group/input">
                                        <label className="block text-sm font-medium text-zinc-400 mb-2 group-focus-within/input:text-cyan-400 transition-colors">Email</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            required
                                            disabled={status === "submitting"}
                                            className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 text-white transition-all duration-300 placeholder:text-zinc-800 disabled:opacity-50"
                                            placeholder="Enter your email"
                                        />
                                    </div>
                                    <div className="group/input">
                                        <label className="block text-sm font-medium text-zinc-400 mb-2 group-focus-within/input:text-cyan-400 transition-colors">Message</label>
                                        <textarea
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            required
                                            disabled={status === "submitting"}
                                            rows={4}
                                            className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 text-white transition-all duration-300 placeholder:text-zinc-800 resize-none disabled:opacity-50"
                                            placeholder="How can I help you?"
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={status === "submitting"}
                                        className="w-full py-4 bg-white text-black font-bold rounded-lg hover:bg-cyan-50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg shadow-white/5 disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2"
                                    >
                                        {status === "submitting" ? (
                                            <>
                                                <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                                Sending...
                                            </>
                                        ) : status === "error" ? (
                                            "Error - Try Again"
                                        ) : (
                                            "Send Message"
                                        )}
                                    </button>
                                </form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>

                <div className="mt-24 pt-8 border-t border-white/5 text-center text-zinc-600 text-sm">
                    <p>© {new Date().getFullYear()} Vinay Sharma. All rights reserved.</p>
                </div>
            </div>
        </section>
    );
}
