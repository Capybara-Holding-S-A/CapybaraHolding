import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export function LighthouseBadge() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-40 h-40 flex items-center justify-center p-4"
        >
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-dashed border-primary/30 rounded-full"
            />

            <div className="bg-primary/10 backdrop-blur-xl border border-primary/20 rounded-full w-full h-full flex flex-col items-center justify-center shadow-[0_0_30px_rgba(141,163,120,0.2)]">
                <Zap className="text-primary mb-1 fill-primary/20" size={24} />
                <span className="text-3xl font-black text-white leading-none">99</span>
                <span className="text-[10px] font-bold text-primary uppercase tracking-[2px] mt-1">Lighthouse</span>
            </div>

            <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -inset-2 bg-primary/5 rounded-full blur-2xl z-negative-1"
            />
        </motion.div>
    );
}
