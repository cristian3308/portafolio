'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy } from 'lucide-react'
import { links } from '../lib/projects'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { useLanguage } from './LanguageProvider'
import { Magnetic } from './motion/Magnetic'
import { Orbs } from './motion/Orbs'
import { Reveal, Stagger, StaggerItem } from './motion/Reveal'

export default function Contact() {
    const { t } = useLanguage()
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        if (!copied) return
        const id = setTimeout(() => setCopied(false), 2000)
        return () => clearTimeout(id)
    }, [copied])

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(links.email)
            setCopied(true)
        } catch {
            window.location.href = `mailto:${links.email}`
        }
    }

    return (
        <section id="contacto" aria-labelledby="contacto-title" className="relative overflow-hidden border-t border-line/70">
            <Orbs variant="contact" />
            <div className="relative mx-auto max-w-6xl px-5 py-28 text-center sm:px-8 md:py-40">
                <Reveal>
                    <h2 id="contacto-title" className="display mx-auto max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)]">
                        {t.contact.title}
                    </h2>
                </Reveal>
                <Reveal delay={0.1}>
                    <p className="mx-auto mt-5 max-w-prose text-lg text-muted">{t.contact.intro}</p>
                </Reveal>

                <Reveal delay={0.2} className="mt-14">
                    <Magnetic strength={0.12}>
                        <a
                            href={`mailto:${links.email}`}
                            className="gradient-text heading block break-all text-[clamp(1.5rem,4.6vw,3.5rem)]"
                        >
                            {links.email}
                        </a>
                    </Magnetic>
                </Reveal>

                <Stagger className="mt-12 flex flex-wrap items-center justify-center gap-3" delay={0.3}>
                    <StaggerItem>
                        <Magnetic>
                            <button type="button" onClick={copy} className="btn-brand min-w-44">
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.span
                                        key={copied ? 'done' : 'copy'}
                                        className="inline-flex items-center gap-2"
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                        <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
                                    </motion.span>
                                </AnimatePresence>
                            </button>
                        </Magnetic>
                    </StaggerItem>
                    <StaggerItem>
                        <Magnetic>
                            <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                                <GithubIcon className="h-4 w-4" />
                                GitHub
                            </a>
                        </Magnetic>
                    </StaggerItem>
                    <StaggerItem>
                        <Magnetic>
                            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                                <LinkedinIcon className="h-4 w-4" />
                                LinkedIn
                            </a>
                        </Magnetic>
                    </StaggerItem>
                </Stagger>
            </div>
        </section>
    )
}
