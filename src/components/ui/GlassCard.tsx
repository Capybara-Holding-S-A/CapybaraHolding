import * as React from "react"
import { cn } from "@/lib/utils"

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode
    gradientContent?: boolean
    dark?: boolean
}

export function GlassCard({ className, children, gradientContent = false, dark = false, ...props }: GlassCardProps) {
    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-2xl border backdrop-blur-xl transition-all duration-500",
                dark
                    ? "bg-dark/80 border-white/5 text-white shadow-xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:-translate-y-1"
                    : "bg-white/60 border-primary/10 shadow-[0_8px_30px_rgba(163,184,153,0.08)] hover:shadow-[0_20px_50px_rgba(163,184,153,0.25)] hover:-translate-y-1",
                className
            )}
            {...props}
        >
            {/* Optional decorative gradient bubble inside */}
            {gradientContent && (
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
            )}

            <div className="relative z-10 p-8 h-full">
                {children}
            </div>
        </div>
    )
}
