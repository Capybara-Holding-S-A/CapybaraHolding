import * as React from "react"
import { motion, useInView } from "framer-motion"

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
    const ref = React.useRef(null)
    const isInView = useInView(ref, { once, margin: "-10% 0px" })

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: yOffset }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
            transition={{
                duration,
                delay,
                ease: [0.25, 0.1, 0.25, 1], // Custom ease for an elegant feel
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}
