'use client'

import { Download } from 'lucide-react'
import { useLanguage } from './LanguageProvider'
import { Magnetic } from './motion/Magnetic'
import { Marquee } from './motion/Marquee'
import { Reveal, Stagger, StaggerItem } from './motion/Reveal'
import Section from './Section'

export default function About({ hasCv }: { hasCv: boolean }) {
    const { t } = useLanguage()

    return (
        <Section id="sobre-mi" title={t.about.title}>
            <div className="grid gap-16 md:grid-cols-[1.2fr_1fr]">
                <div className="space-y-5 text-lg leading-relaxed">
                    {t.about.bio.map((p, i) => (
                        <Reveal key={p} delay={i * 0.1}>
                            <p className="max-w-prose">{p}</p>
                        </Reveal>
                    ))}
                    {hasCv && (
                        <Reveal delay={0.2} className="pt-3">
                            <Magnetic>
                                <a href="/cv.pdf" download className="btn-ghost">
                                    <Download className="h-4 w-4" />
                                    {t.nav.cv}
                                </a>
                            </Magnetic>
                        </Reveal>
                    )}
                </div>

                <div>
                    <Reveal>
                        <h3 className="heading text-xl">{t.about.toolsTitle}</h3>
                    </Reveal>
                    <Stagger as="div" className="mt-6 border-t border-line">
                        {t.about.tools.map((group) => (
                            <StaggerItem key={group.group} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-4 text-sm">
                                <span className="text-muted">{group.group}</span>
                                <span>{group.items.join(', ')}</span>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </div>
            </div>

            {/* Full-bleed tech strip, two rows sliding in opposite directions */}
            <div className="relative left-1/2 mt-20 w-screen -translate-x-1/2 space-y-4">
                <Marquee items={t.about.marquee[0]} duration={45} />
                <Marquee items={t.about.marquee[1]} duration={50} reverse />
            </div>
        </Section>
    )
}
