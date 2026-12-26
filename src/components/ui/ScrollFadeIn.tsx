import * as React from "react"

interface ScrollFadeInProps {
    children: React.ReactNode
    delay?: number
    duration?: number
    yOffset?: number
    className?: string
    once?: boolean
}

export function ScrollFadeIn({
    children,
    delay = 0,
    duration = 0.6,
    yOffset = 30,
    className = "",
    once = true,
}: ScrollFadeInProps) {
    const ref = React.useRef<HTMLDivElement>(null)
    const [isVisible, setIsVisible] = React.useState(false)

    React.useEffect(() => {
        const element = ref.current
        if (!element) return

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
            setIsVisible(true)
            return
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true)
                if (once) observer.unobserve(entry.target)
            } else if (!once) {
                setIsVisible(false)
            }
        }, { rootMargin: "-10% 0px" })

        observer.observe(element)
        return () => observer.disconnect()
    }, [once])

    return (
        <div
            ref={ref}
            className={`scroll-fade-in ${isVisible ? "is-visible" : ""} ${className}`}
            style={{
                "--scroll-fade-delay": `${delay}s`,
                "--scroll-fade-duration": `${duration}s`,
                "--scroll-fade-offset": `${yOffset}px`,
            } as React.CSSProperties}
        >
            {children}
        </div>
    )
}
