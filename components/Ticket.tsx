'use client'

import { useEffect, useRef } from 'react'
import { PROJECT_COUNT } from '../lib/projects'
import { useLanguage } from './LanguageProvider'
import { Tilt } from './motion/Tilt'

// Deterministic bar widths so server and client render the same barcode.
const BARS = Array.from('CRISTHIAN-0001-DEV', (c, i) => ((c.charCodeAt(0) * (i + 3)) % 4) + 1)

/** Thermal ticket that prints out of a slot when it first comes into view, then tilts with the pointer. */
export default function Ticket() {
    const { t } = useLanguage()
    const k = t.hero.ticket
    const ref = useRef<HTMLDivElement>(null)

    // The print waits until the printer is on screen (it sits below the fold on phones).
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
            { threshold: 0.3 },
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])

    return (
        <Tilt max={10} className="mx-auto w-full max-w-[22rem]">
            <div ref={ref} className="ticket relative">
                {/* Printer mouth */}
                <div className="relative z-10 h-5 rounded-full bg-slot shadow-[0_10px_30px_-10px_rgb(var(--brand)/0.6),inset_0_-3px_0_rgba(255,255,255,0.08)]" />
                {/* Paper feed: clipped under the mouth so the ticket appears to come out of it */}
                <div className="-mt-2.5 overflow-hidden px-3">
                    <div className="printing">
                        <div className="bg-paper px-6 pb-5 pt-8 font-mono text-[11px] leading-relaxed text-thermal shadow-[0_24px_40px_-20px_rgba(0,0,0,0.5)]">
                            <p className="text-center text-[10px] uppercase tracking-[0.2em] text-thermal/60">{k.heading}</p>
                            <p className="heading mt-4 text-center font-sans text-2xl">Cristhian Campos</p>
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
                                <span className="rounded-sm bg-lane px-2 py-0.5 text-thermal">{k.status}</span>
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
        </Tilt>
    )
}
