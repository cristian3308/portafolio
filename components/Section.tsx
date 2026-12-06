import type { ReactNode } from 'react'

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
        <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
            <div className="lane-line mb-12 w-40" aria-hidden="true" />
            <h2 id={`${id}-title`} className="display text-[clamp(2.5rem,6vw,4.5rem)]">
                {title}
            </h2>
            {intro && <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">{intro}</p>}
            <div className="mt-14">{children}</div>
        </section>
    )
}
