import { motion } from "framer-motion";

interface QuanticOrbProps {
    className?: string;
    delay?: number;
    size?: string;
    color?: string;
}

export function QuanticOrb({
    className = "",
    delay = 0,
    size = "w-[300px] h-[300px]",
    color = "bg-primary/20",
}: QuanticOrbProps) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.2, 1],
                x: [0, 50, 0],
                y: [0, 30, 0],
            }}
            transition={{
                duration: 15,
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut",
            }}
            className={`absolute rounded-full blur-[100px] pointer-events-none z-negative-1 ${size} ${color} ${className}`}
        />
    );
}
