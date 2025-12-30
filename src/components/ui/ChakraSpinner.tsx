"use client";

import React from "react";
import { motion } from "framer-motion";

export function ChakraSpinner() {
    return (
        <div className="relative w-full h-full flex items-center justify-center filter drop-shadow-[0_0_30px_rgba(0,190,255,0.6)]">
            <motion.svg
                viewBox="0 0 200 200"
                className="w-full h-full"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            >
                <defs>
                    {/* Metallic Gold Gradient 1 */}
                    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF7CC" />
                        <stop offset="25%" stopColor="#FFD700" />
                        <stop offset="50%" stopColor="#B8860B" />
                        <stop offset="75%" stopColor="#FFD700" />
                        <stop offset="100%" stopColor="#AA771C" />
                    </linearGradient>

                    {/* Metallic Gold Gradient 2 (Reverse) */}
                    <linearGradient id="goldGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#AA771C" />
                        <stop offset="50%" stopColor="#FFD700" />
                        <stop offset="100%" stopColor="#FFF7CC" />
                    </linearGradient>

                    {/* Blue Energy Gradient */}
                    <radialGradient id="blueEnergy" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(200, 240, 255, 0.9)" />
                        <stop offset="60%" stopColor="rgba(0, 150, 255, 0.4)" />
                        <stop offset="100%" stopColor="rgba(0, 50, 150, 0)" />
                    </radialGradient>

                    {/* 3D Lighting Filter */}
                    <filter id="bevel">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
                        <feSpecularLighting in="blur" surfaceScale="5" specularConstant="1" specularExponent="20" lightingColor="#white" result="spec">
                            <fePointLight x="-5000" y="-10000" z="20000" />
                        </feSpecularLighting>
                        <feComposite in="spec" in2="SourceAlpha" operator="in" result="specOut" />
                        <feComposite in="SourceGraphic" in2="specOut" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
                    </filter>
                </defs>

                {/* --- BLUE ENERGY CORE --- */}
                <circle cx="100" cy="100" r="60" fill="url(#blueEnergy)" className="animate-pulse" />

                {/* --- OUTER RING WITH BLADES --- */}
                <g filter="url(#bevel)">
                    {/* Ring Body */}
                    <circle cx="100" cy="100" r="70" fill="none" stroke="url(#goldGrad)" strokeWidth="15" />

                    {/* Inner Detailed Ring */}
                    <circle cx="100" cy="100" r="55" fill="none" stroke="url(#goldGrad2)" strokeWidth="4" strokeDasharray="5,2" />

                    {/* 12 Sharp Blades */}
                    {[...Array(12)].map((_, i) => (
                        <path
                            key={i}
                            d="M100,20 L110,40 L90,40 Z" /* Blade shape */
                            fill="url(#goldGrad)"
                            transform={`rotate(${i * 30} 100 100)`}
                        />
                    ))}

                    {/* Inner Spikes */}
                    {[...Array(6)].map((_, i) => (
                        <path
                            key={`inner-${i}`}
                            d="M100,50 L105,70 L95,70 Z"
                            fill="url(#goldGrad2)"
                            transform={`rotate(${i * 60 + 15} 100 100)`}
                        />
                    ))}
                </g>

                {/* Center Hub */}
                <circle cx="100" cy="100" r="15" fill="url(#goldGrad)" filter="url(#bevel)" />
                <circle cx="100" cy="100" r="5" fill="#fff" opacity="0.8" />

            </motion.svg>

            {/* Central Blue Flare Overlay */}
            <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full animate-ping" />
        </div>
    );
}
