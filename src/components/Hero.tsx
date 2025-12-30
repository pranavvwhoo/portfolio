"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import React, { useRef } from "react";

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
            {/* Parallax Background */}
            <motion.div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{
                    backgroundImage: "url('/images/mahishmati-bg.png')",
                    y: y,
                    scale: 1.1
                }}
            >
                {/* Dark Cinematic Vignette */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/90" />
                <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/80" />
            </motion.div>

            {/* Embers */}
            <div className="fire-container">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="ember"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDuration: `${3 + Math.random() * 5}s`,
                            animationDelay: `${Math.random() * 5}s`
                        }}
                    />
                ))}
            </div>

            {/* Main Title Block */}
            <motion.div
                className="relative z-10 text-center px-4"
                style={{ opacity }}
            >
                <motion.div
                    initial={{ scale: 2, opacity: 0, filter: "blur(20px)" }}
                    animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="mb-6 relative"
                >
                    {/* Heavy Stone Text Effect */}
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase font-serif stone-text drop-shadow-2xl">
                        Pranav<br />Vaghela
                    </h1>
                    {/* Gold Overlay (Masked) - Optional Shine Effect */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-overlay">
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase font-serif bg-gradient-to-br from-transparent via-[#FFD700] to-transparent bg-clip-text text-transparent opacity-50">
                            Pranav<br />Vaghela
                        </h1>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                >
                    <div className="h-1 w-32 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent mx-auto mb-4" />
                    <p className="text-[#FFD700] tracking-[0.4em] uppercase text-sm md:text-base font-serif drop-shadow-lg">
                        Architect of Digital Empires
                    </p>
                </motion.div>

                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="mt-12 group relative px-10 py-4 bg-transparent border-2 border-[#BF953F] text-[#FFD700] font-bold tracking-widest uppercase transition-all duration-300 hover:scale-105"
                >
                    <span className="relative z-10 drop-shadow-md">Enter The Kingdom</span>
                    <div className="absolute inset-0 bg-[#BF953F]/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.button>
            </motion.div>

            {/* Scroll Hint */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#BF953F]"
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <ChevronDown size={40} className="drop-shadow-lg" />
            </motion.div>
        </section>
    );
}
