import { motion } from 'framer-motion';

export const GlowingBackground = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-dark">
            {/* Primary Orb */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                    x: ['-20%', '10%', '-20%'],
                    y: ['-20%', '10%', '-20%'],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen"
            />

            {/* Accent Orb */}
            <motion.div
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.2, 0.4, 0.2],
                    x: ['20%', '-10%', '20%'],
                    y: ['20%', '-10%', '20%'],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 2
                }}
                className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] mix-blend-screen"
            />

            {/* Subtle Center Orb */}
            <motion.div
                animate={{
                    scale: [0.8, 1.1, 0.8],
                    opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[80px]"
            />

            {/* Grid textured overlay */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay opacity-20"></div>
        </div>
    );
};
