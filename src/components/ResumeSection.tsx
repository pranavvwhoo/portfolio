"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ResumeSectionProps {
    title: string;
    subtitle?: string;
    children: React.ReactNode;
    align?: "left" | "right" | "center";
    className?: string;
    id?: string;
}

export function ResumeSection({ title, subtitle, children, align = "center", className, id }: ResumeSectionProps) {
    return (
        <section id={id} className={cn("relative py-32 px-4 md:px-10 overflow-hidden", className)}>
            {/* Background for section is simplified to allow focus on content cards */}
            <div className="max-w-7xl mx-auto relative z-10">

                {/* Title Block - Looks like a carved header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className={cn("mb-20 relative", {
                        "text-left": align === "left",
                        "text-right": align === "right",
                        "text-center": align === "center"
                    })}
                >
                    <h2 className="text-5xl md:text-7xl font-serif font-bold text-[#FFD700] mb-4 drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)] gold-text-metal">
                        {title}
                    </h2>
                    {subtitle && (
                        <p className="text-xl md:text-2xl text-[#d4af37] font-serif uppercase tracking-widest opacity-80">
                            {subtitle}
                        </p>
                    )}
                    {/* Divider Sword/Line */}
                    <div className={cn("h-[2px] bg-gradient-to-r from-transparent via-[#FFD700] to-transparent mt-6 opacity-50", {
                        "mx-0 mr-auto": align === "left",
                        "mx-0 ml-auto": align === "right",
                        "mx-auto": align === "center"
                    })} style={{ width: "300px" }} />
                </motion.div>

                {/* Content Container (Royal Tablet Style) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative rounded-lg shadow-2xl overflow-hidden group"
                >
                    {/* Texture Background */}
                    <div className="absolute inset-0 z-0 opacity-40 bg-repeat" style={{ backgroundImage: "url('/images/royal-texture.png')", backgroundSize: "300px" }} />
                    <div className="absolute inset-0 bg-[#0f0f0f]/90 z-0" /> {/* Darken texture */}

                    <div className="relative z-10 p-8 md:p-16 border border-[#333]">
                        {children}
                    </div>

                    {/* Gold Cormer Accents */}
                    <div className="absolute top-0 left-0 w-24 h-24 border-t-[3px] border-l-[3px] border-[#FFD700]/60 rounded-tl-3xl pointer-events-none" />
                    <div className="absolute top-0 right-0 w-24 h-24 border-t-[3px] border-r-[3px] border-[#FFD700]/60 rounded-tr-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 border-b-[3px] border-l-[3px] border-[#FFD700]/60 rounded-bl-3xl pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-24 h-24 border-b-[3px] border-r-[3px] border-[#FFD700]/60 rounded-br-3xl pointer-events-none" />

                    {/* Glow Effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#FFD700]/0 via-[#FFD700]/10 to-[#FFD700]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl pointer-events-none" />
                </motion.div>
            </div>
        </section>
    );
}
