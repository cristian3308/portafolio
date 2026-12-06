'use client'

import { motion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { PROJECT_COUNT, links } from '../lib/projects'
import { useLanguage } from './LanguageProvider'
import { Counter } from './motion/Counter'
import { Magnetic } from './motion/Magnetic'
import { Orbs } from './motion/Orbs'
import Ticket from './Ticket'
import TypedRoles from './TypedRoles'

const EASE = [0.23, 1, 0.32, 1] as const

/** Fades and rises in after the headline, in load order. */
function After({ delay, children, className }: { delay: number; children: React.ReactNode; className?: string }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay, ease: EASE }}
        >
            {children}
        </motion.div>
    )
}

export default function Hero() {
    const { t, locale } = useLanguage()
    let word = 0

    return (
        <section className="relative overflow-hidden">
            <Orbs variant="hero" />
            <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0" />

            <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-5 pb-20 pt-28 sm:px-8 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
                <div>
                    <After delay={0.15}>
                        <p className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-sm">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                            </span>
                            {t.hero.available}
                        </p>
                    </After>

                    <After delay={0.25} className="mt-6">
                        <p className="gradient-text heading text-2xl sm:text-3xl">{t.hero.name}</p>
                    </After>

                    {/* Headline: each word rises out of its own line box, 50 ms apart */}
                    <h1 key={locale} className="display mt-3 text-[clamp(2.5rem,5vw,4.25rem)]">
                        {t.hero.title.map((line) => (
                            <span key={line} className="block">
                                {line.split(' ').map((w) => {
                                    const i = word++
                                    return (
                                        <span key={w + i} className="inline-block overflow-hidden pb-[0.08em] align-top">
                                            <motion.span
                                                className="inline-block"
                                                initial={{ y: '110%' }}
                                                animate={{ y: 0 }}
                                                transition={{ duration: 0.7, delay: 0.35 + i * 0.05, ease: EASE }}
                                            >
                                                {w}
                                            </motion.span>
                                            &nbsp;
                                        </span>
                                    )
                                })}
                            </span>
                        ))}
                    </h1>

                    <After delay={0.8} className="mt-6">
                        <TypedRoles key={locale} roles={t.hero.roles} />
                    </After>

                    <After delay={0.9}>
                        <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">{t.hero.intro}</p>
                    </After>

                    <After delay={1} className="mt-9 flex flex-wrap gap-3">
                        <Magnetic>
                            <a href="#proyectos" className="btn-brand">
                                {t.hero.primary}
                                <ArrowDown className="h-4 w-4" />
                            </a>
                        </Magnetic>
                        <Magnetic>
                            <a href={`mailto:${links.email}`} className="btn-ghost">
                                {t.hero.secondary}
                            </a>
                        </Magnetic>
                    </After>

                    <After delay={1.1}>
                        <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line/70 pt-6">
                            {t.hero.stats.map((s) => (
                                <div key={s.label} className="flex flex-col-reverse">
                                    <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                                    <dd className="heading text-3xl sm:text-4xl">
                                        {typeof s.value === 'number' ? (
                                            <Counter to={s.value} suffix={s.suffix} delay={1.3} />
                                        ) : s.value === '{count}' ? (
                                            <Counter to={PROJECT_COUNT} delay={1.3} />
                                        ) : (
                                            s.value
                                        )}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </After>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
                >
                    <Ticket />
                </motion.div>
            </div>
        </section>
    )
}
