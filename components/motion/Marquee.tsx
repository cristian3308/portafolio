/** Infinite horizontal strip. The list is rendered twice and the track slides by half its width (CSS, compositor-only). */
export function Marquee({ items, reverse = false, duration = 40 }: { items: string[]; reverse?: boolean; duration?: number }) {
    return (
        <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
            <div
                className="marquee-track flex w-max gap-4"
                data-reverse={reverse ? '' : undefined}
                style={{ '--dur': `${duration}s` } as React.CSSProperties}
            >
                {[0, 1].map((copy) => (
                    <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 gap-4">
                        {items.map((item) => (
                            <li key={item} className="glass whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium">
                                {item}
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    )
}
