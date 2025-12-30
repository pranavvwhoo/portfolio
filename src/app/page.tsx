"use client";

import React, { useEffect, useState } from "react";
import "./globals.css";
import { ChevronDown, Crown, Shield, Sword, Scroll, Zap, Target, BookOpen, Flame, Trophy } from "lucide-react";

import { Hero } from "@/components/Hero";
import { ResumeSection } from "@/components/ResumeSection";
import { ChakraSpinner } from "@/components/ui/ChakraSpinner";
import { Shankh, Lotus, Wheel, OrnamentData, Trident, Gada, ArrowHead, BrahmastraDisk, Pillar, Vajra, ChakraWeapon } from "@/components/vectors/RoyalSVGs";
import { motion, useScroll, useTransform } from "framer-motion";

const SHLOKAS = [
    {
        text: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।",
        meaning: "You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.",
        source: "Bhagavad Gita 2.47",
        pos: "top-20 left-10"
    },
    {
        text: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत।",
        meaning: "Whenever there is a decline in righteousness, O Arjuna, I manifest Myself.",
        source: "Bhagavad Gita 4.7",
        pos: "top-[40%] right-10"
    },
    {
        text: "योगः कर्मसु कौशलम्",
        meaning: "Yoga is excellence in action.",
        source: "Bhagavad Gita 2.50",
        pos: "bottom-40 left-20"
    }
];

export default function Home() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
    const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const experiences = [
        {
            role: "Full-Stack Developer",
            company: "Mavericks Racing (TCET)",
            period: "06/2024 - 12/2024",
            desc: "Architected the full frontend ecosystem. Orchestrated project structure, routing flow, and scalable component architecture for the racing team. Utilized Vite, tsconfig, and Tailwind for modular code.",
            icon: <Zap size={24} className="text-[#FFD700]" />,
            tech: "React, Typescript, Tailwind"
        },
        {
            role: "Machine Learning Engineer",
            company: "Alumni Internship",
            period: "06/2023 - 08/2023",
            desc: "Formulated a dual-model demand forecasting system using Prophet achieving 96% prediction score. Curated complete ML workflow including data cleaning, EDA, and feature engineering.",
            icon: <Target size={24} className="text-[#CD7F32]" />,
            tech: "Python, Prophet, ML"
        }
    ];

    const projects = [
        {
            title: "Scheduler App",
            desc: "Designed an Excel-to-JSON extraction system handling complex merged cells. Copyright filed.",
            tech: "Flutter, Dart, Firebase"
        },
        {
            title: "HealthBuddy",
            desc: "Engineered a cross-platform healthcare app with real-time push notifications and lab test booking.",
            tech: "Flutter, Dart, Firebase"
        },
        {
            title: "Mavericks Racing Site",
            desc: "Orchestrated a responsive racing-themed interface. Optimized build configuration and interaction patterns.",
            tech: "TypeScript, Tailwind, Vite"
        },
        {
            title: "Shakti (AI Wellness)",
            desc: "Curated AI-driven wellness insights using a trained Gemini model. Extensible architecture for future use-cases.",
            tech: "Flutter, Dart, Gemini AI"
        }
    ];

    const education = [
        {
            degree: "B.Tech in Computer Engineering",
            inst: "SVKM's Dwarkadas Jivanlal Sanghvi College",
            cgpa: "9.16 CGPA",
            year: "2024-2027"
        },
        {
            degree: "Diploma in Computer Engineering",
            inst: "SVKM's Shri Bhagubhai Mafatlal Polytechnic",
            cgpa: "9.42 GPA",
            year: "2021-2024"
        }
    ];

    const techStack = [
        // DIVYASTRAS (Large)
        { name: "Flutter", type: "Sudarshan Chakra", icon: <ChakraWeapon className="w-20 h-20" />, isDivya: true },
        { name: "Firebase", type: "Indra's Vajra", icon: <Vajra className="w-20 h-20" />, isDivya: true },

        // STANDARD ASTRAS (Small Grid) - Languages
        { name: "C/C++", type: "Gada", icon: <Gada className="w-8 h-8" /> },
        { name: "Java", type: "Trident", icon: <Trident className="w-8 h-8" /> },
        { name: "Python", type: "Arrow", icon: <ArrowHead className="w-8 h-8" /> },
        { name: "JS/TS", type: "Arrow", icon: <ArrowHead className="w-8 h-8" /> },
        { name: "Dart", type: "Arrow", icon: <ArrowHead className="w-8 h-8" /> },

        // Frameworks
        { name: "React/Node", type: "Brahmastra", icon: <BrahmastraDisk className="w-8 h-8" /> },
        { name: "Flask/OpenCV", type: "Trident", icon: <Trident className="w-8 h-8" /> },

        // Tools
        { name: "Git/Docker", type: "Shield", icon: <Wheel className="w-8 h-8 animate-spin-slow" /> },
        { name: "AWS/Azure", type: "Gada", icon: <Gada className="w-8 h-8" /> },
        { name: "Figma/BI", type: "Lotus", icon: <Lotus className="w-8 h-8" /> },

        // Databases
        { name: "SQL/Mongo", type: "Trident", icon: <Trident className="w-8 h-8" /> },
    ];

    return (
        <main className="min-h-screen bg-[#050505] text-[#F5E6CA] pb-20 selection:bg-[#FFD700] selection:text-black overflow-x-hidden relative">

            {/* Background Ornaments */}
            <motion.div style={{ y: y1 }} className="fixed top-1/4 -left-20 w-96 h-96 opacity-5 z-0 pointer-events-none">
                <Wheel className="w-full h-full text-[#FFD700]" />
            </motion.div>
            <motion.div style={{ y: y2 }} className="fixed bottom-1/4 -right-20 w-96 h-96 opacity-5 z-0 pointer-events-none">
                <Lotus className="w-full h-full text-[#FFD700]" />
            </motion.div>

            {/* Floating Shlokas */}
            {mounted && SHLOKAS.map((shloka, i) => (
                <motion.div
                    key={i}
                    className={`absolute ${shloka.pos} z-0 pointer-events-none opacity-20 hidden md:block`}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.15 }}
                    transition={{ duration: 2 }}
                >
                    <h3 className="text-4xl md:text-6xl text-[#FFD700] font-serif font-bold whitespace-nowrap opacity-30 select-none">
                        {shloka.text}
                    </h3>
                </motion.div>
            ))}

            <Hero />

            {/* --- BIO --- */}
            <ResumeSection title="The Protagonist" subtitle="Pranav Vaghela" id="about">
                <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
                    <div className="flex-1 space-y-6">
                        <div className="flex items-center gap-4 mb-4">
                            <Shankh className="w-12 h-12" />
                            <h3 className="text-3xl font-serif text-[#FFD700]">The Archer of Code</h3>
                        </div>

                        <p className="text-[#d4d4d4] text-lg leading-relaxed border-l-4 border-[#800020] pl-6 italic relative">
                            <span className="absolute -top-4 -left-2 text-6xl text-[#800020] opacity-50">"</span>
                            Like Arjuna with his Gandiva, I wield technology to conquer complex problems.
                            My aim is always precision and excellence.
                        </p>

                        <div className="flex gap-4 items-center mt-6">
                            <div className="h-[1px] w-20 bg-[#FFD700]" />
                            <span className="text-[#FFD700] font-serif italic text-sm">न हि ज्ञानेन सदृशं पवित्रमिह विद्यते</span>
                            <div className="h-[1px] w-20 bg-[#FFD700]" />
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <motion.div whileHover={{ scale: 1.05 }} className="bg-[#1a1a1a] p-4 border border-[#333] rounded hover:border-[#FFD700] group relative overflow-hidden">
                                <div className="absolute -right-4 -top-4 opacity-10 group-hover:opacity-20 transition-opacity rotate-12"><Trophy size={80} /></div>
                                <Trophy className="text-[#FFD700] mb-3 w-8 h-8" />
                                <div className="text-sm md:text-base font-serif font-bold text-[#FFD700] uppercase tracking-wider leading-tight">President of Math Club</div>
                                <div className="text-xs text-gray-500 mt-2 font-serif italic text-[#CD7F32]">Leadership Victory</div>
                            </motion.div>

                            <motion.div whileHover={{ scale: 1.05 }} className="bg-[#1a1a1a] p-4 border border-[#333] rounded hover:border-[#FFD700] group relative overflow-hidden">
                                <div className="absolute -right-4 -top-4 opacity-10 group-hover:opacity-20 transition-opacity rotate-12"><Crown size={80} /></div>
                                <Crown className="text-[#FFD700] mb-3 w-8 h-8" />
                                <div className="text-sm md:text-base font-serif font-bold text-[#FFD700] uppercase tracking-wider leading-tight">TechVanza Runner Up</div>
                                <div className="text-xs text-gray-500 mt-2 font-serif italic text-[#CD7F32]">Hackathon Victory</div>
                            </motion.div>
                        </div>
                    </div>

                    <div className="w-full md:w-1/3">
                        <div className="w-96 h-96 relative -my-10 mx-auto"><ChakraSpinner /></div>
                    </div>
                </div>
            </ResumeSection>

            <div className="w-full flex justify-center py-10 opacity-50"><OrnamentData className="w-64 h-12" /></div>

            {/* --- ASTRAS --- */}
            <section className="py-24 relative overflow-hidden bg-[#0A0500]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#330000_0%,_#000000_100%)] z-0" />
                <div className="absolute inset-0 bg-[url('/images/mahishmati-bg.png')] opacity-10 bg-cover bg-fixed bg-center mix-blend-overlay z-0 pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-6xl md:text-7xl font-serif font-bold mb-4 fire-text uppercase tracking-widest"
                    >
                        The Divine Astras
                    </motion.h2>
                    <p className="text-[#FF4500] font-serif italic text-xl mb-12">Weapons from the Heavens</p>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {techStack.map((tech, i) => (
                            <motion.div
                                key={tech.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.05 }}
                                className={`
                     flex flex-col items-center justify-center p-4 group cursor-pointer relative overflow-visible
                     ${tech.isDivya
                                        ? 'divyastra-card col-span-2 md:col-span-2 aspect-[16/9] md:aspect-auto rounded-lg'
                                        : 'astra-card rounded aspect-square hover:bg-[#1a0b00]'}
                  `}
                            >
                                {/* Background Glow Only (No rotation) */}
                                {tech.isDivya && (
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#FF4500]/20 to-transparent z-0 animate-pulse pointer-events-none" />
                                )}

                                <div className={`relative z-10 transform transition-transform duration-500 mb-3 drop-shadow-[0_0_10px_#FFD700] ${tech.isDivya ? 'scale-110 group-hover:scale-125' : 'group-hover:scale-125'}`}>
                                    {tech.icon}
                                </div>

                                <h3 className={`relative z-10 font-bold font-serif text-[#F5E6CA] group-hover:text-[#FFD700] transition-colors text-center ${tech.isDivya ? 'text-3xl gold-text-metal' : 'text-sm'}`}>
                                    {tech.name}
                                </h3>

                                {tech.isDivya && (
                                    <div className="relative z-10 mt-2 flex flex-col items-center">
                                        <span className="text-[#00BFFF] font-bold uppercase tracking-[0.3em] text-xs drop-shadow-[0_0_5px_#00BFFF] mb-1">
                                            {tech.type}
                                        </span>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="w-full flex justify-center py-10 opacity-50"><OrnamentData className="w-64 h-12" /></div>

            {/* --- EXPERIENCE --- */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1 }}
            >
                <ResumeSection title="Kurukshetra" subtitle="The Professional Battlefield" align="center" id="experience">
                    <div className="text-center mb-10 opacity-70">
                        <h4 className="text-xl md:text-2xl text-[#FFD700] font-serif">कर्मण्येवाधिकारस्ते मा फलेषु कदाचन</h4>
                    </div>
                    <div className="space-y-24 relative mt-16">
                        <div className="absolute left-1/2 top-0 bottom-0 w-[4px] bg-[url('/images/royal-texture.png')] bg-contain opacity-50 -translate-x-1/2 hidden md:block mask-image-linear-gradient" />

                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                <div className="flex-1 w-full bg-[#0d0d0d] p-8 border border-[#333] rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-default hover:border-[#FFD700] transition-colors">
                                    <h3 className="text-2xl font-bold text-[#FFD700] font-serif mb-1">{exp.role}</h3>
                                    <div className="text-[#CD7F32] font-semibold mb-4">{exp.company}</div>
                                    <p className="text-gray-300 text-sm leading-relaxed mb-4">{exp.desc}</p>
                                </div>
                                <div className="relative z-10 w-20 h-20 rounded-full bg-[#050505] border-4 border-[#FFD700] flex items-center justify-center">{exp.icon}</div>
                                <div className="flex-1 hidden md:block" />
                            </motion.div>
                        ))}
                    </div>
                </ResumeSection>
            </motion.div>

            <div className="w-full flex justify-center py-10 opacity-50"><OrnamentData className="w-64 h-12" /></div>

            {/* --- PROJECTS --- */}
            <motion.section
                className="py-24 bg-black relative overflow-hidden"
                id="projects"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-serif text-[#FFD700] mb-2 gold-text-metal">Royal Monuments</h2>
                        <p className="text-[#CD7F32] font-serif italic">Kingdoms Built by Code (Projects)</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
                        {projects.map((p, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="monument-card group relative h-full flex"
                            >
                                <div className="w-12 flex-shrink-0 flex flex-col justify-end"><Pillar className="h-full w-full opacity-60 group-hover:opacity-100 pillar transition-all" /></div>
                                <div className="flex-grow bg-[#0f0f0f] border-t-4 border-b-4 border-[#FFD700] p-8 relative overflow-hidden flex flex-col">
                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-[#FFD700] opacity-0 group-hover:opacity-10 blur-3xl transition-opacity" />
                                    <div className="flex justify-between items-start mb-4 relative z-10"><h4 className="text-3xl font-bold text-[#e5e5e5] group-hover:text-[#FFD700] font-serif transition-colors">{p.title}</h4><Lotus className="w-10 h-10 text-[#333] group-hover:text-[#FFD700] transition-colors" /></div>
                                    <p className="text-gray-400 text-sm mb-6 leading-relaxed relative z-10">{p.desc}</p>
                                    <div className="mt-auto relative z-10"><span className="text-xs font-mono text-[#d4af37] border border-[#d4af37]/30 px-3 py-1 bg-black/30 rounded">{p.tech}</span></div>
                                </div>
                                <div className="w-12 flex-shrink-0 flex flex-col justify-end"><Pillar className="h-full w-full opacity-60 group-hover:opacity-100 pillar transition-all" /></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* --- GURUKUL SCROLLS --- */}
            <motion.section
                className="py-24 bg-black relative scroll-container"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                <div className="text-center mb-16 relative z-10">
                    <Flame className="mx-auto text-[#FF4500] w-12 h-12 mb-4 animate-bounce" />
                    <h2 className="text-4xl font-serif text-[#FFD700] gold-text-metal">The Gurukul</h2>
                </div>
                <div className="flex flex-col md:flex-row justify-center gap-16 px-4 max-w-6xl mx-auto perspective-[1000px]">
                    {education.map((edu, i) => (
                        <motion.div
                            key={i}
                            initial={{ rotateX: 90, opacity: 0 }}
                            whileInView={{ rotateX: 0, opacity: 1 }}
                            whileHover={{ rotateX: 5, scale: 1.05 }}
                            transition={{ duration: 0.8, delay: i * 0.2 }}
                            className="flex-1 max-w-md mx-auto relative group scroll-paper"
                        >
                            <div className="relative bg-[#F5E6CA] p-12 text-black shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden rounded-sm">
                                <div className="absolute inset-0 bg-[url('/images/parchment.png')] bg-cover opacity-60 mix-blend-multiply" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10rem] opacity-5 pointer-events-none font-serif text-[#800020]">ॐ</div>
                                <div className="relative z-10 text-center"><div className="w-full h-2 bg-[#800020] mb-6 opacity-80" /><h3 className="text-2xl font-bold font-serif text-[#4A0012] mb-2 uppercase tracking-wide">{edu.degree}</h3><p className="font-semibold text-[#5d4037] mb-8 italic">{edu.inst}</p><div className="flex justify-between items-center border-t border-[#800020]/30 pt-4 font-mono text-[#800020] font-bold"><span>{edu.year}</span><span className="text-xl bg-[#800020] text-[#F5E6CA] px-2 py-1 rounded">{edu.cgpa}</span></div><div className="w-full h-2 bg-[#800020] mt-6 opacity-80" /></div>
                            </div>
                            <div className="absolute -top-4 -left-4 -right-4 h-8 bg-[#3e2723] rounded-full shadow-lg border-2 border-[#5d4037]" />
                            <div className="absolute -bottom-4 -left-4 -right-4 h-8 bg-[#3e2723] rounded-full shadow-lg border-2 border-[#5d4037]" />
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* --- FOOTER --- */}
            <footer className="py-20 bg-[#050505] text-center border-t border-[#222] relative overflow-hidden">
                <div className="absolute inset-0 flex justify-center items-center opacity-10 pointer-events-none">
                    <Wheel className="w-[800px] h-[800px] text-[#FFD700] animate-[spin_60s_linear_infinite]" />
                </div>

                <div className="max-w-2xl mx-auto px-4 relative z-10">

                    <div className="text-8xl hover:scale-110 transition-transform cursor-pointer inline-block drop-shadow-[0_0_10px_rgba(255,215,0,0.5)] mb-8">🕉️</div>

                    <div className="mb-8">
                        <h4 className="text-2xl md:text-3xl text-[#FFD700] font-serif mb-4 leading-relaxed">
                            यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः।<br />
                            तत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम।।
                        </h4>
                        <p className="text-sm text-[#CD7F32] font-serif italic">
                            "Wherever there is Krishna, the Master of all Mystics, and wherever there is Arjuna, the Supreme Archer, there will also certainly be opulence, victory, extraordinary power, and morality."
                        </p>
                    </div>

                    <p className="text-gray-500 text-sm mt-8 pb-8 pt-8 border-t border-[#333]">
                        &copy; 2024 Pranav Vaghela.
                    </p>
                </div>
            </footer>
        </main>
    );
}
