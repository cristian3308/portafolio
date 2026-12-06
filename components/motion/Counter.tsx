'use client'

import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

const format = (n: number) => Math.round(n).toLocaleString('es-CO')

/** Counts from 0 up to `to` once it is in view. Under reduced motion it shows the final value. */
export function Counter({
    to,
    duration = 1.6,
    delay = 0,
    suffix = '',
}: {
    to: number
    duration?: number
    /** Seconds to wait after entering the view, e.g. while a parent is still fading in. */
    delay?: number
    suffix?: string
}) {
    const ref = useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
    const reduce = useReducedMotion()

    // Before it is seen, rewind to 0 so the count-up starts from nothing (avoids a 13 → 0 → 13 flash).
    useEffect(() => {
        const el = ref.current
        if (el && !reduce && !inView) el.textContent = format(0) + suffix
    }, [reduce, inView, suffix])

    useEffect(() => {
        const el = ref.current
        if (!el || !inView || reduce) return
        const controls = animate(0, to, {
            duration,
            delay,
            ease: [0.23, 1, 0.32, 1],
            onUpdate: (v) => {
                el.textContent = format(v) + suffix
            },
        })
        return () => controls.stop()
    }, [inView, reduce, to, duration, delay, suffix])

    // Server render and no-JS show the real number; the effect rewinds it to 0 only when it can animate.
    return (
        <span ref={ref} className="tabular-nums">
            {format(to) + suffix}
        </span>
    )
}
