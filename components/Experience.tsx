'use client'

import { useLanguage } from './LanguageProvider'
import Section from './Section'

export default function Experience() {
    const { t } = useLanguage()

    return (
        <Section id="experiencia" title={t.experience.title}>
            <ol className="border-t border-line">
                {t.experience.items.map((item) => (
                    <li key={item.title + item.period} className="grid gap-2 border-b border-line py-8 md:grid-cols-[12rem_1fr] md:gap-10">
                        <p className="text-sm tabular-nums text-muted">{item.period}</p>
                        <div>
                            <h3 className="heading text-2xl">{item.title}</h3>
                            <p className="mt-1 font-medium">{item.place}</p>
                            <p className="mt-3 max-w-prose leading-relaxed text-muted">{item.description}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </Section>
    )
}
