'use client'

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import type { ReactNode, PointerEvent } from 'react'
import { usePointerFine } from './usePointerFine'

const SPRING = { type: 'spring' as const, stiffness: 180, damping: 18, mass: 0.5 }

/**
 * Tilts in 3D toward the pointer. With `spotlight`, a soft light follows the pointer across the surface.
 * Does nothing on touch devices; reduced motion is handled by MotionConfig (transforms are skipped).
 */
export function Tilt({
    children,
    max = 8,
    spotlight = false,
    className,
}: {
    children: ReactNode
    max?: number
    spotlight?: boolean
    className?: string
}) {
    const fine = usePointerFine()
    const px = useMotionValue(0.5)
    const py = useMotionValue(0.5)
    const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), SPRING)
    const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), SPRING)
    const lightX = useTransform(px, (v) => `${v * 100}%`)
    const lightY = useTransform(py, (v) => `${v * 100}%`)
    const glow = useMotionTemplate`radial-gradient(420px circle at ${lightX} ${lightY}, rgb(var(--brand) / 0.16), transparent 60%)`
    const glowOpacity = useSpring(0, { stiffness: 200, damping: 30 })

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        if (!fine) return
        const r = e.currentTarget.getBoundingClientRect()
        px.set((e.clientX - r.left) / r.width)
        py.set((e.clientY - r.top) / r.height)
        glowOpacity.set(1)
    }

    const reset = () => {
        px.set(0.5)
        py.set(0.5)
        glowOpacity.set(0)
    }

    return (
        <div className="[perspective:1000px]">
            <motion.div
                className={`relative ${className ?? ''}`}
                style={fine ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
                onPointerMove={onMove}
                onPointerLeave={reset}
            >
                {children}
                {spotlight && fine && (
                    <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[inherit]"
                        style={{ background: glow, opacity: glowOpacity }}
                    />
                )}
            </motion.div>
        </div>
    )
}
