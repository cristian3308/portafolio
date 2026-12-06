'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

const SETS = {
    hero: [
        { className: '-right-40 -top-40 h-[34rem] w-[34rem] from-brand/30 to-brand2/20', dur: '22s' },
        { className: '-bottom-48 -left-40 h-[30rem] w-[30rem] from-brand2/25 to-pink-500/15', dur: '26s' },
        { className: 'left-1/3 top-1/4 h-[22rem] w-[22rem] from-cyan-400/10 to-brand/15', dur: '30s' },
    ],
    contact: [
        { className: '-left-32 top-10 h-[26rem] w-[26rem] from-brand/25 to-brand2/15', dur: '24s' },
        { className: '-right-32 bottom-0 h-[26rem] w-[26rem] from-brand2/20 to-pink-500/15', dur: '28s' },
    ],
}

/** Blurred light blobs: CSS drifts them, scroll adds a slow parallax. */
export function Orbs({ variant = 'hero' }: { variant?: keyof typeof SETS }) {
    const reduce = useReducedMotion()
    const { scrollY } = useScroll()
    const y = useTransform(scrollY, [0, 1000], [0, reduce ? 0 : variant === 'hero' ? 220 : 60])

    return (
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" style={{ y }}>
            {SETS[variant].map((orb, i) => (
                <div
                    key={i}
                    className={`orb absolute rounded-full bg-gradient-to-br blur-[100px] ${orb.className}`}
                    style={{ '--dur': orb.dur } as React.CSSProperties}
                />
            ))}
        </motion.div>
    )
}
