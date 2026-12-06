'use client'

import type { FeaturedId } from '../lib/projects'
import { useLanguage } from './LanguageProvider'

// Small illustrative mockups, one per featured project. Static on purpose:
// they explain what the software is, they don't need to move.

function PosPreview() {
    const p = useLanguage().t.projects.preview.pos
    const rows: [string, string][] = [
        [p.plate, 'KLM 482'],
        [p.in, '07:12'],
        [p.out, '09:47'],
    ]
    return (
        <div className="mx-auto w-48 -rotate-2">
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
    )
}

function GasPreview() {
    const p = useLanguage().t.projects.preview.gas
    const values = [62, 74, 58, 81, 93, 100, 70]
    return (
        <div className="w-full max-w-64 rounded-xl border border-line bg-surface p-4">
            <p className="text-xs font-semibold">{p.sales}</p>
            <div className="mt-4 flex h-24 items-end gap-2">
                {values.map((v, i) => (
                    <div key={i} className="flex h-full flex-1 flex-col items-center gap-1.5">
                        <div className="flex w-full flex-1 items-end">
                            <span className={`w-full rounded-sm ${i === 5 ? 'bg-lane' : 'bg-ink/20'}`} style={{ height: `${v}%` }} />
                        </div>
                        <span className="text-[10px] text-muted">{p.days[i]}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

function PlataPreview() {
    const p = useLanguage().t.projects.preview.plata
    return (
        <div className="mx-auto w-40 rounded-[1.75rem] border-[5px] border-slot bg-surface p-3 shadow-md">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line" />
            <p className="text-[10px] text-muted">{p.available}</p>
            <p className="heading mt-1 text-xl">$ 412.300</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
                <div className="h-full w-[38%] rounded-full bg-lane" />
            </div>
            <p className="mt-2 text-[10px] text-muted">{p.month}</p>
            <div className="mt-4 space-y-1.5">
                <div className="h-6 rounded-lg bg-ink/[0.06]" />
                <div className="h-6 rounded-lg bg-ink/[0.06]" />
            </div>
        </div>
    )
}

function AssistantPreview() {
    const p = useLanguage().t.projects.preview.assistant
    return (
        <div className="w-full max-w-64 space-y-2 text-xs leading-snug">
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-ink px-3 py-2 text-bg">{p.question}</p>
            <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm border border-line bg-surface px-3 py-2">{p.answer}</p>
        </div>
    )
}

const previews: Record<FeaturedId, () => React.ReactElement> = {
    pos: PosPreview,
    gasportal: GasPreview,
    miplata: PlataPreview,
    assistant: AssistantPreview,
}

export default function ProjectPreview({ id }: { id: FeaturedId }) {
    const Preview = previews[id]
    return (
        <div aria-hidden="true" className="grid min-h-56 place-items-center rounded-2xl bg-ink/[0.04] p-8">
            <Preview />
        </div>
    )
}
