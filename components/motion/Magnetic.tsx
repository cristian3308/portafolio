'use client'

import { motion, useMotionValue, useSpring } from 'motion/react'
import type { ReactNode, PointerEvent } from 'react'
import { useMotionAllowed } from './usePointerFine'

const SPRING = { stiffness: 200, damping: 15, mass: 0.4 }

/** Pulls its child toward the pointer while hovered; springs back on leave. Inert on touch and under reduced motion. */
export function Magnetic({
    children,
    strength = 0.25,
    className,
}: {
    children: ReactNode
    strength?: number
    className?: string
}) {
    const fine = useMotionAllowed()
    const x = useSpring(useMotionValue(0), SPRING)
    const y = useSpring(useMotionValue(0), SPRING)

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        if (!fine) return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
    }

    const reset = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.div className={`inline-block ${className ?? ''}`} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
            {children}
        </motion.div>
    )
}
