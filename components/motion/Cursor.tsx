'use client'

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { usePointerFine } from './usePointerFine'

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, [data-cursor]'

/** Dot that tracks the pointer exactly plus a ring that follows on a spring and grows over interactive elements. */
export function Cursor() {
    const fine = usePointerFine()
    const x = useMotionValue(-100)
    const y = useMotionValue(-100)
    const reduce = useReducedMotion()
    const springX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.5 })
    const springY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.5 })
    // Under reduced motion the ring sits on the pointer instead of trailing it.
    const ringX = reduce ? x : springX
    const ringY = reduce ? y : springY
    const [hover, setHover] = useState(false)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        if (!fine) return
        const root = document.documentElement

        const move = (e: PointerEvent) => {
            x.set(e.clientX)
            y.set(e.clientY)
            setVisible(true)
            // Hide the system cursor only once ours is on screen, so a still mouse never loses its cursor.
            root.classList.add('has-cursor')
        }
        const over = (e: PointerEvent) => setHover(!!(e.target as Element | null)?.closest?.(INTERACTIVE))
        const leave = () => {
            setVisible(false)
            root.classList.remove('has-cursor')
        }

        window.addEventListener('pointermove', move, { passive: true })
        document.addEventListener('pointerover', over, { passive: true })
        root.addEventListener('pointerleave', leave)
        return () => {
            root.classList.remove('has-cursor')
            window.removeEventListener('pointermove', move)
            document.removeEventListener('pointerover', over)
            root.removeEventListener('pointerleave', leave)
        }
    }, [fine, x, y])

    if (!fine) return null

    return (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] mix-blend-difference">
            <motion.div
                className="absolute -ml-1 -mt-1 left-0 top-0 h-2 w-2 rounded-full bg-white"
                style={{ x, y }}
                animate={{ opacity: visible && !hover ? 1 : 0, scale: hover ? 0.5 : 1 }}
                transition={{ duration: 0.15 }}
            />
            <motion.div
                className="absolute -ml-[18px] -mt-[18px] left-0 top-0 h-9 w-9 rounded-full border border-white"
                style={{ x: ringX, y: ringY }}
                animate={{ opacity: visible ? 1 : 0, scale: hover ? 1.8 : 1, backgroundColor: hover ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0)' }}
                transition={{ type: 'spring', duration: 0.35, bounce: 0.2 }}
            />
        </div>
    )
}
