import React from "react";

export const GoldGradient = ({ id }: { id: string }) => (
    <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BF953F" />
            <stop offset="50%" stopColor="#FCF6BA" />
            <stop offset="100%" stopColor="#AA771C" />
        </linearGradient>
        <linearGradient id={`${id}_fire`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#FF4500" />
            <stop offset="50%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#FFFF00" />
        </linearGradient>
        <linearGradient id={`${id}_lightning`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0FFFF" />
            <stop offset="50%" stopColor="#00BFFF" />
            <stop offset="100%" stopColor="#1E90FF" />
        </linearGradient>
        <radialGradient id={`${id}_chakra_core`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#00BFFF" />
            <stop offset="100%" stopColor="transparent" />
        </radialGradient>
    </defs>
);

export const Shankh = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className} fill="url(#goldGradientShankh)">
        <GoldGradient id="goldGradientShankh" />
        <path d="M20,50 C20,20 60,10 80,30 C90,40 90,60 80,70 C70,80 50,90 30,80 C10,70 10,60 20,50 Z M30,50 Q50,40 70,60" stroke="#800020" strokeWidth="2" />
        <path d="M15,55 Q50,-10 90,40" fill="none" stroke="url(#goldGradientShankh)" strokeWidth="3" />
        <circle cx="40" cy="50" r="15" fill="none" stroke="#CD7F32" strokeWidth="1" />
    </svg>
);

export const Lotus = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <GoldGradient id="goldLotus" />
        <path d="M50,80 Q30,50 50,20 Q70,50 50,80 Z" fill="url(#goldLotus)" />
        <path d="M50,80 Q20,60 30,30 Q40,50 50,80 Z" fill="#D4AF37" opacity="0.8" />
        <path d="M50,80 Q80,60 70,30 Q60,50 50,80 Z" fill="#D4AF37" opacity="0.8" />
        <path d="M30,30 Q10,40 20,70" fill="none" stroke="#BF953F" strokeWidth="2" />
        <path d="M70,30 Q90,40 80,70" fill="none" stroke="#BF953F" strokeWidth="2" />
    </svg>
);

export const Wheel = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <GoldGradient id="goldWheel" />
        <circle cx="50" cy="50" r="45" fill="none" stroke="url(#goldWheel)" strokeWidth="4" />
        <circle cx="50" cy="50" r="10" fill="url(#goldWheel)" />
        {[...Array(12)].map((_, i) => (
            <line
                key={i}
                x1="50" y1="50" x2="50" y2="5"
                stroke="#CD7F32"
                strokeWidth="2"
                transform={`rotate(${i * 30} 50 50)`}
            />
        ))}
    </svg>
);

export const OrnamentData = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 200 40" className={className}>
        <GoldGradient id="ornament" />
        <path d="M0,20 Q50,0 100,20 Q150,40 200,20" fill="none" stroke="url(#ornament)" strokeWidth="2" />
        <circle cx="100" cy="20" r="5" fill="#800020" />
        <circle cx="50" cy="10" r="3" fill="#BF953F" />
        <circle cx="150" cy="30" r="3" fill="#BF953F" />
    </svg>
);

// --- NEW WEAPONS ---

export const Trident = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <GoldGradient id="trishul" />
        <path d="M50,10 L55,40 L45,40 Z" fill="url(#trishul)" />
        <rect x="48" y="40" width="4" height="60" fill="url(#trishul)" />
        <path d="M48,40 Q20,40 20,15 L25,15 Q30,35 48,45" fill="url(#trishul)" />
        <path d="M52,40 Q80,40 80,15 L75,15 Q70,35 52,45" fill="url(#trishul)" />
    </svg>
);

export const Gada = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <GoldGradient id="gada" />
        <rect x="45" y="50" width="10" height="50" fill="#8B4513" />
        <circle cx="50" cy="30" r="25" fill="url(#gada)" />
        <path d="M50,5 L50,15 M80,30 L70,30 M50,55 L50,45 M20,30 L30,30" stroke="#000" strokeWidth="2" />
    </svg>
);

export const ArrowHead = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <GoldGradient id="arrow" />
        <path d="M50,10 L80,60 L50,50 L20,60 Z" fill="url(#arrow)" />
        <rect x="48" y="50" width="4" height="50" fill="#CD7F32" />
        <path d="M50,10 Q60,30 50,50 Q40,30 50,10" fill="url(#arrow_fire)" opacity="0.6" className="animate-pulse" />
    </svg>
);

export const BrahmastraDisk = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <defs>
            <radialGradient id="brahmaEnergy" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="40%" stopColor="#00FFFF" />
                <stop offset="100%" stopColor="transparent" />
            </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="40" fill="url(#brahmaEnergy)" className="animate-pulse" />
        <path d="M50,10 L55,50 L50,90 L45,50 Z" fill="#fff" className="animate-spin origin-center" />
        <path d="M10,50 L50,55 L90,50 L50,45 Z" fill="#fff" className="animate-spin origin-center" />
    </svg>
);

export const Pillar = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 200" className={className}>
        <GoldGradient id="pillar" />
        {/* Base */}
        <rect x="20" y="180" width="60" height="20" fill="#333" stroke="url(#pillar)" />
        <rect x="30" y="170" width="40" height="10" fill="#444" />
        {/* Shaft */}
        <rect x="35" y="30" width="30" height="140" fill="url(#pillar)" opacity="0.8" />
        {/* Capital */}
        <path d="M20,30 L80,30 L70,10 L30,10 Z" fill="url(#pillar)" />
        {/* Fluting lines */}
        <line x1="42" y1="30" x2="42" y2="170" stroke="#000" opacity="0.3" />
        <line x1="50" y1="30" x2="50" y2="170" stroke="#000" opacity="0.3" />
        <line x1="58" y1="30" x2="58" y2="170" stroke="#000" opacity="0.3" />
    </svg>
);

// --- NEW COMPLICATED WEAPONS ---

// Vajra - The Lightning Weapon (Indra's weapon) - For Flutter
export const Vajra = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <GoldGradient id="vajra" />
        {/* Center Grip */}
        <circle cx="50" cy="50" r="8" fill="url(#vajra)" stroke="#B8860B" strokeWidth="2" />
        <rect x="46" y="42" width="8" height="16" fill="url(#vajra)" />

        {/* Top Prongs */}
        <path d="M50,42 Q30,25 50,5 Q70,25 50,42" fill="url(#vajra_lightning)" opacity="0.8" className="animate-pulse" />
        <path d="M50,42 Q20,30 35,5" fill="none" stroke="url(#vajra)" strokeWidth="3" />
        <path d="M50,42 Q80,30 65,5" fill="none" stroke="url(#vajra)" strokeWidth="3" />
        <path d="M50,42 L50,5" stroke="url(#vajra)" strokeWidth="4" />

        {/* Bottom Prongs */}
        <path d="M50,58 Q30,75 50,95 Q70,75 50,58" fill="url(#vajra_lightning)" opacity="0.8" className="animate-pulse" />
        <path d="M50,58 Q20,70 35,95" fill="none" stroke="url(#vajra)" strokeWidth="3" />
        <path d="M50,58 Q80,70 65,95" fill="none" stroke="url(#vajra)" strokeWidth="3" />
        <path d="M50,58 L50,95" stroke="url(#vajra)" strokeWidth="4" />

        {/* Sparks */}
        <circle cx="30" cy="20" r="2" fill="#00FFFF" className="animate-ping" />
        <circle cx="70" cy="80" r="2" fill="#00FFFF" className="animate-ping" style={{ animationDelay: '0.5s' }} />
    </svg>
);

// Sudarshan Chakra - The Ultimate Spinning Disc - For Web Dev
export const ChakraWeapon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className}>
        <GoldGradient id="chakra" />
        {/* Glowing Core */}
        <circle cx="50" cy="50" r="45" fill="url(#chakra_chakra_core)" className="animate-pulse" />

        {/* Spinning Blades Group */}
        <g className="animate-spin origin-center" style={{ animationDuration: '3s' }}>
            <circle cx="50" cy="50" r="30" fill="none" stroke="url(#chakra)" strokeWidth="5" />
            <circle cx="50" cy="50" r="10" fill="url(#chakra)" />

            {/* Six Blades */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
                <path
                    key={deg}
                    d="M50,20 L60,10 L40,10 Z"
                    fill="url(#chakra)"
                    transform={`rotate(${deg} 50 50)`}
                />
            ))}
            {/* Inner Connections */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
                <line
                    key={`line-${deg}`}
                    x1="50" y1="50" x2="50" y2="20"
                    stroke="url(#chakra)"
                    strokeWidth="2"
                    transform={`rotate(${deg} 50 50)`}
                />
            ))}
        </g>

        {/* Static Outer Aura Ring */}
        <circle cx="50" cy="50" r="48" fill="none" stroke="#00BFFF" strokeWidth="1" strokeDasharray="4,4" className="animate-spin origin-center" style={{ animationDuration: '10s', animationDirection: 'reverse' }} />
    </svg>
);
