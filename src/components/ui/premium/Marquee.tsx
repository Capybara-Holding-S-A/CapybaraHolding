import { cn } from '@/lib/utils';

interface MarqueeProps {
    items: string[];
    direction?: 'left' | 'right';
    speed?: 'fast' | 'normal' | 'slow';
    className?: string;
}

export const Marquee = ({ items, direction = 'left', speed = 'normal', className }: MarqueeProps) => {

    // Using simple CSS infinite animation (we will define the keyframes in index.css)
    const speedClass = speed === 'fast' ? 'duration-15000' : speed === 'slow' ? 'duration-30000' : 'duration-20000';
    const directionClass = direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse';

    return (
        <div className={cn("relative flex w-full overflow-hidden bg-bg/50 py-4 border-y border-white/5", className)}>
            <div className={cn("flex w-max min-w-full shrink-0 items-center justify-around gap-8 px-4", directionClass, speedClass)}>
                {/* Render items twice for seamless loop */}
                {[...items, ...items, ...items, ...items].map((item, index) => (
                    <span key={index} className="text-xl md:text-2xl font-bold text-white/20 whitespace-nowrap tracking-widest uppercase">
                        {item} •
                    </span>
                ))}
            </div>
        </div>
    );
};
