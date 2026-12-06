'use client'

import { useLanguage } from './LanguageProvider'
import Section from './Section'
import Timeline from './Timeline'

export default function Experience() {
    const { t } = useLanguage()

    return (
        <>
            <Section id="experiencia" title={t.experience.title}>
                <Timeline items={t.experience.items} />
            </Section>
            <Section id="formacion" title={t.education.title}>
                <Timeline items={t.education.items} />
            </Section>
        </>
    )
}
