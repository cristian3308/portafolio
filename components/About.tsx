'use client'

import { Download } from 'lucide-react'
import { useLanguage } from './LanguageProvider'
import Section from './Section'

export default function About({ hasCv }: { hasCv: boolean }) {
    const { t } = useLanguage()

    return (
        <Section id="sobre-mi" title={t.about.title}>
            <div className="grid gap-16 md:grid-cols-[1.2fr_1fr]">
                <div className="space-y-5 text-lg leading-relaxed">
                    {t.about.bio.map((p) => (
                        <p key={p} className="max-w-prose">
                            {p}
                        </p>
                    ))}
                    {hasCv && (
                        <a href="/cv.pdf" download className="btn-ghost !mt-8">
                            <Download className="h-4 w-4" />
                            {t.nav.cv}
                        </a>
                    )}
                </div>

                <div>
                    <h3 className="heading text-xl">{t.about.toolsTitle}</h3>
                    <dl className="mt-6 border-t border-line">
                        {t.about.tools.map((group) => (
                            <div key={group.group} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-4 text-sm">
                                <dt className="text-muted">{group.group}</dt>
                                <dd>{group.items.join(', ')}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </Section>
    )
}
