'use client'

import { motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import type { FeaturedId } from '../lib/projects'
import { useLanguage } from './LanguageProvider'
import { Counter } from './motion/Counter'

// Small illustrative mockups, one per featured project. Each one plays a short
// demonstration of what the software does the first time it scrolls into view.

const EASE = [0.23, 1, 0.32, 1] as const

function PosPreview({ inView }: { inView: boolean }) {
    const p = useLanguage().t.projects.preview.pos
    const rows: [string, string][] = [
        [p.plate, 'KLM 482'],
        [p.in, '07:12'],
        [p.out, '09:47'],
    ]
    return (
        <div className="ticket mx-auto w-48 -rotate-2" data-inview={inView ? '' : undefined}>
            <div className="relative z-10 h-3 rounded-full bg-slot" />
            <div className="-mt-1.5 overflow-hidden px-2">
                <div className="printing">
                    <div className="bg-paper px-4 pb-3 pt-4 font-mono text-[10px] leading-relaxed text-thermal shadow-md">
                        <p className="text-center font-bold">WILSON CARS &amp; WASH</p>
                        <div className="my-2 border-t border-dashed border-thermal/40" />
                        {rows.map(([l, v]) => (
                            <p key={l} className="flex justify-between">
                                <span>{l}</span>
                                <span>{v}</span>
                            </p>
                        ))}
                        <div className="my-2 border-t border-dashed border-thermal/40" />
                        <p className="flex justify-between text-xs font-bold">
                            <span>{p.total}</span>
                            <span>$ 7.000</span>
                        </p>
                    </div>
                    <div className="ticket-edge" />
                </div>
            </div>
        </div>
    )
}

function GasPreview({ inView }: { inView: boolean }) {
    const p = useLanguage().t.projects.preview.gas
    const values = [62, 74, 58, 81, 93, 100, 70]
    return (
        <div className="glass w-full max-w-64 rounded-2xl p-4">
            <p className="text-xs font-semibold">{p.sales}</p>
            <div className="mt-4 flex h-24 items-end gap-2">
                {values.map((v, i) => (
                    <div key={i} className="flex h-full flex-1 flex-col items-center gap-1.5">
                        <div className="flex w-full flex-1 items-end">
                            <motion.span
                                className={`w-full origin-bottom rounded-sm ${i === 5 ? 'bg-gradient-to-t from-brand to-brand2' : 'bg-ink/20'}`}
                                style={{ height: `${v}%` }}
                                initial={{ scaleY: 0 }}
                                animate={inView ? { scaleY: 1 } : undefined}
                                transition={{ duration: 0.7, delay: 0.2 + i * 0.06, ease: EASE }}
                            />
                        </div>
                        <span className="text-[10px] text-muted">{p.days[i]}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

function PlataPreview({ inView }: { inView: boolean }) {
    const p = useLanguage().t.projects.preview.plata
    return (
        <div className="mx-auto w-40 rounded-[1.75rem] border-[5px] border-slot bg-surface p-3 shadow-xl shadow-brand/10">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line" />
            <p className="text-[10px] text-muted">{p.available}</p>
            <p className="heading mt-1 text-xl">
                $ <Counter to={412300} duration={1.8} />
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
                <motion.div
                    className="gradient-bar h-full w-full origin-left rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 0.38 } : undefined}
                    transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
                />
            </div>
            <p className="mt-2 text-[10px] text-muted">{p.month}</p>
            <div className="mt-4 space-y-1.5">
                {[0, 1].map((i) => (
                    <motion.div
                        key={i}
                        className="h-6 rounded-lg bg-ink/[0.06]"
                        initial={{ opacity: 0, x: -8 }}
                        animate={inView ? { opacity: 1, x: 0 } : undefined}
                        transition={{ duration: 0.4, delay: 0.9 + i * 0.1, ease: EASE }}
                    />
                ))}
            </div>
        </div>
    )
}

function AssistantPreview({ inView }: { inView: boolean }) {
    const p = useLanguage().t.projects.preview.assistant
    const reduce = useReducedMotion()
    // 0 nothing, 1 question, 2 typing, 3 answer
    const [step, setStep] = useState(0)

    useEffect(() => {
        if (!inView) return
        if (reduce) {
            const id = window.setTimeout(() => setStep(3), 0)
            return () => window.clearTimeout(id)
        }
        const timers = [300, 900, 2200].map((ms, i) => window.setTimeout(() => setStep(i + 1), ms))
        return () => timers.forEach(window.clearTimeout)
    }, [inView, reduce])

    const bubble = { initial: { opacity: 0, y: 8, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { duration: 0.3, ease: EASE } }

    return (
        <div className="flex min-h-32 w-full max-w-64 flex-col justify-end gap-2 text-xs leading-snug">
            {step >= 1 && (
                <motion.p {...bubble} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-br from-brand to-brand2 px-3 py-2 text-white">
                    {p.question}
                </motion.p>
            )}
            {step === 2 && (
                <motion.p {...bubble} className="glass flex w-fit gap-1 rounded-2xl rounded-bl-sm px-3 py-3" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                        <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-muted" style={{ animationDelay: `${i * 150}ms` }} />
                    ))}
                </motion.p>
            )}
            {step >= 3 && (
                <motion.p {...bubble} className="glass w-fit max-w-[90%] rounded-2xl rounded-bl-sm px-3 py-2">
                    {p.answer}
                </motion.p>
            )}
        </div>
    )
}

const previews: Record<FeaturedId, (props: { inView: boolean }) => React.ReactElement> = {
    pos: PosPreview,
    gasportal: GasPreview,
    miplata: PlataPreview,
    assistant: AssistantPreview,
}

export default function ProjectPreview({ id }: { id: FeaturedId }) {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
    const Preview = previews[id]
    return (
        <div
            ref={ref}
            aria-hidden="true"
            className="relative grid min-h-60 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand/[0.08] to-brand2/[0.06] p-8 [transform:translateZ(30px)]"
        >
            <div aria-hidden="true" className="dot-grid absolute inset-0" />
            <div className="relative w-full">
                <div className="grid place-items-center">
                    <Preview inView={inView} />
                </div>
            </div>
        </div>
    )
}
