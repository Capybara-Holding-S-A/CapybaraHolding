import React from 'react'
import { cn } from '@/lib/utils'

interface TiltCardProps {
    children: React.ReactNode
    className?: string
}

export const TiltCard = ({ children, className }: TiltCardProps) => (
    <div className={cn("tilt-card h-full w-full", className)}>
        {children}
    </div>
)
