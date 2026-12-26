import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
}

export const TiltCard = ({ children, className }: TiltCardProps) => {
    // Simple 3D tilt effect using framer-motion whileHover
    return (
        <motion.div
            whileHover={{
                scale: 1.02,
                rotateX: 2,
                rotateY: -2,
                z: 20
            }}
            transition={{
                type: "spring",
                stiffness: 300,
                damping: 20
            }}
            style={{ perspective: 1000 }}
            className={cn("h-full w-full transform-gpu", className)}
        >
            {children}
        </motion.div>
    );
};
