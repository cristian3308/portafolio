'use client'

import { motion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'

const EASE = [0.23, 1, 0.32, 1] as const

type Tag = 'div' | 'li' | 'section' | 'p' | 'span'

/** Fades and rises into place the first time it scrolls into view. */
export function Reveal({
    children,
    delay = 0,
    y = 24,
    as = 'div',
    className,
}: {
    children: ReactNode
    delay?: number
    y?: number
    as?: Tag
    className?: string
}) {
    const Component = motion[as]
    return (
        <Component
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.6, delay, ease: EASE }}
        >
            {children}
        </Component>
    )
}

const container = (gap: number, delay: number): Variants => ({
    hidden: {},
    show: { transition: { staggerChildren: gap, delayChildren: delay } },
})

const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}

/** Children marked with StaggerItem enter one after another (60 ms apart by default). */
export function Stagger({
    children,
    gap = 0.06,
    delay = 0,
    as = 'div',
    className,
}: {
    children: ReactNode
    gap?: number
    delay?: number
    as?: 'div' | 'ul' | 'ol' | 'tbody'
    className?: string
}) {
    const Component = motion[as]
    return (
        <Component
            className={className}
            variants={container(gap, delay)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        >
            {children}
        </Component>
    )
}

export function StaggerItem({
    children,
    as = 'div',
    className,
}: {
    children: ReactNode
    as?: 'div' | 'li' | 'tr' | 'span'
    className?: string
}) {
    const Component = motion[as]
    return (
        <Component className={className} variants={item}>
            {children}
        </Component>
    )
}
