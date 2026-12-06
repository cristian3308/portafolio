'use client'

import { useEffect, useRef } from 'react'
import { useLanguage } from './LanguageProvider'
import { PROJECT_COUNT, links } from '../lib/projects'

// Deterministic bar widths so server and client render the same barcode.
const BARS = Array.from('CRISTIAN-0001-DEV', (c, i) => ((c.charCodeAt(0) * (i + 3)) % 4) + 1)

function Ticket() {
    const { t } = useLanguage()
    const k = t.hero.ticket
    const ref = useRef<HTMLDivElement>(null)

    // Below the fold (phones) the print waits until the printer is on screen.
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.dataset.inview = ''
                    io.disconnect()
                }
            },
            { threshold: 0.35 },
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])

    return (
        <div ref={ref} className="ticket relative mx-auto w-full max-w-[22rem]">
            {/* Printer mouth */}
            <div className="relative z-10 h-5 rounded-full bg-slot shadow-[inset_0_-3px_0_rgba(255,255,255,0.06)]" />
            {/* Paper feed: clipped under the mouth so the ticket appears to come out of it */}
            <div className="-mt-2.5 overflow-hidden px-3">
                <div className="printing">
                    <div className="bg-paper px-6 pb-5 pt-8 font-mono text-[11px] leading-relaxed text-thermal shadow-[0_18px_30px_-18px_rgba(0,0,0,0.35)]">
                        <p className="text-center text-[10px] uppercase tracking-[0.2em] text-thermal/60">{k.heading}</p>
                        <p className="mt-4 text-center font-sans text-2xl heading">Cristian</p>
                        <p className="text-center">{k.role}</p>
                        <p className="mt-1 text-center text-thermal/60">{k.number}</p>

                        <div className="my-4 border-t border-dashed border-thermal/40" />

                        <dl className="space-y-1.5">
                            {k.rows.map(([label, value]) => (
                                <div key={label} className="flex items-baseline gap-2">
                                    <dt className="shrink-0">{label}</dt>
                                    <span className="flex-1 translate-y-[-3px] border-b border-dotted border-thermal/40" />
                                    <dd className="text-right">{value.replace('{count}', String(PROJECT_COUNT))}</dd>
                                </div>
                            ))}
                        </dl>

                        <div className="my-4 border-t border-dashed border-thermal/40" />

                        <div className="flex items-center justify-between text-[13px] font-bold">
                            <span>{k.statusLabel}</span>
                            <span className="rounded-sm bg-thermal px-2 py-0.5 text-paper">{k.status}</span>
                        </div>

                        <div className="mt-6 flex h-12 items-stretch justify-center gap-[2px]" aria-hidden="true">
                            {BARS.flatMap((w, i) => [
                                <span key={`b${i}`} className="bg-thermal" style={{ width: w + 1 }} />,
                                <span key={`s${i}`} style={{ width: ((w + i) % 3) + 1 }} />,
                            ])}
                        </div>
                        <p className="mt-1 text-center tracking-[0.3em]">0001-2026</p>
                        <p className="mt-4 text-center text-thermal/70">{k.thanks}</p>
                    </div>
                    <div className="ticket-edge" />
                </div>
            </div>
        </div>
    )
}

export default function Hero() {
    const { t } = useLanguage()

    return (
        <section className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
            <div>
                <h1 className="display text-[clamp(2.5rem,5vw,4.25rem)]">
                    {t.hero.title.map((line, i) => (
                        <span key={line} className="block overflow-hidden pb-[0.06em]">
                            <span className="rise" style={{ '--i': i } as React.CSSProperties}>
                                {line}
                            </span>
                        </span>
                    ))}
                </h1>

                <p
                    className="appear mt-8 max-w-prose text-lg leading-relaxed text-muted"
                    style={{ '--d': '450ms' } as React.CSSProperties}
                >
                    {t.hero.intro}
                </p>

                <div className="appear mt-10 flex flex-wrap gap-3" style={{ '--d': '550ms' } as React.CSSProperties}>
                    <a href="#proyectos" className="btn-brand">
                        {t.hero.primary}
                    </a>
                    <a href={`mailto:${links.email}`} className="btn-ghost">
                        {t.hero.secondary}
                    </a>
                </div>
            </div>

            <Ticket />
        </section>
    )
}
