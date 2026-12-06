'use client'

import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import type { TimelineItem } from '../lib/translations'
import { Reveal } from './motion/Reveal'

/** Vertical timeline whose line draws itself as the section scrolls past. */
export default function Timeline({ items }: { items: TimelineItem[] }) {
    const ref = useRef<HTMLOListElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
    const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

    return (
        <ol ref={ref} className="relative max-w-3xl">
            {/* Track + progress line */}
            <span aria-hidden="true" className="absolute bottom-2 left-[15px] top-2 w-px bg-line" />
            <motion.span
                aria-hidden="true"
                className="absolute bottom-2 left-[15px] top-2 w-px origin-top bg-gradient-to-b from-brand via-brand2 to-pink-500"
                style={{ scaleY }}
            />

            {items.map((item, i) => (
                <li key={item.title + item.period} className="relative pb-12 pl-14 last:pb-0">
                    <motion.span
                        aria-hidden="true"
                        className="absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full border border-brand/40 bg-bg shadow-lg shadow-brand/20"
                        initial={{ scale: 0.5, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: '0px 0px -20% 0px' }}
                        transition={{ type: 'spring', duration: 0.5, bounce: 0.3, delay: 0.05 * i }}
                    >
                        <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-brand to-brand2" />
                    </motion.span>

                    <Reveal y={20}>
                        <div className="glass rounded-2xl p-6 transition-colors duration-300 hover:border-brand/40 sm:p-7">
                            <p className="font-mono text-xs text-brand">{item.period}</p>
                            <h3 className="heading mt-2 text-2xl">{item.title}</h3>
                            <p className="mt-1 font-medium">{item.place}</p>
                            <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
                        </div>
                    </Reveal>
                </li>
            ))}
        </ol>
    )
}
