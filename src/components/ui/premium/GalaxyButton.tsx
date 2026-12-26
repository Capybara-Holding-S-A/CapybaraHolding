import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

interface GalaxyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    text: string;
    href?: string;
    icon?: React.ReactNode;
}

export const GalaxyButton = ({ className, text, href, icon = <ArrowRight size={18} />, ...props }: GalaxyButtonProps) => {

    const ButtonInner = () => (
        <>
            <span className="relative z-1 flex items-center justify-center gap-2 font-semibold tracking-wide text-white transition-transform duration-300 group-hover:scale-105">
                {text}
                {icon && <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
            </span>
            {/* Subtle Pulse Glow Effect instead of Shimmer */}
            <div className="absolute inset-0 z-0 h-full w-full bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-pulse" />

            {/* Base gradient */}
            <div className="absolute inset-0 z-negative-1 bg-linear-to-r from-primary to-accent transition-opacity duration-300 group-hover:opacity-90 rounded-full" />
        </>
    );

    const commonClasses = cn(
        "group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full px-8 py-2 shadow-[0_4px_20px_rgba(163,184,153,0.4)] transition-all hover:shadow-[0_8px_30px_rgba(163,184,153,0.6)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 bg-primary",
        className
    );

    if (href) {
        return (
            <a href={href} target={href.startsWith('http') ? "_blank" : "_self"} rel={href.startsWith('http') ? "noopener noreferrer" : ""} className={commonClasses}>
                <ButtonInner />
            </a>
        );
    }

    return (
        <button className={commonClasses} {...props}>
            <ButtonInner />
        </button>
    );
};
