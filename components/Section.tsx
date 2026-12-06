'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { Reveal } from './motion/Reveal'

export default function Section({
    id,
    title,
    intro,
    children,
}: {
    id: string
    title: string
    intro?: string
    children: ReactNode
}) {
    return (
        <section id={id} aria-labelledby={`${id}-title`} className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
            <motion.div
                aria-hidden="true"
                className="gradient-bar mb-8 h-1 w-16 origin-left rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            />
            <Reveal>
                <h2 id={`${id}-title`} className="display text-[clamp(2.5rem,6vw,4.5rem)]">
                    {title}
                </h2>
            </Reveal>
            {intro && (
                <Reveal delay={0.1}>
                    <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">{intro}</p>
                </Reveal>
            )}
            <div className="mt-14">{children}</div>
        </section>
    )
}
