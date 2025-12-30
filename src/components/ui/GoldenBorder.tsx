import React from "react";
import { cn } from "@/lib/utils";

interface GoldenBorderProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export function GoldenBorder({ children, className, ...props }: GoldenBorderProps) {
    return (
        <div
            className={cn(
                "relative p-1 bg-gradient-to-b from-[#FFD700] via-[#CD7F32] to-[#FFD700] rounded-lg shadow-2xl",
                className
            )}
            {...props}
        >
            <div className="absolute inset-0 border-2 border-[#800020] opacity-50 rounded-lg pointer-events-none" />
            <div className="bg-[#0A0A1A] rounded-md overflow-hidden relative">
                {children}

                {/* Corner Ornaments */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#FFD700] rounded-tl-lg" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#FFD700] rounded-tr-lg" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#FFD700] rounded-bl-lg" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#FFD700] rounded-br-lg" />
            </div>
        </div>
    );
}
