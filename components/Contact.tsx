'use client'

import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { links } from '../lib/projects'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { useLanguage } from './LanguageProvider'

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
        <section id="contacto" aria-labelledby="contacto-title" className="bg-slot text-[#ECEDE9]">
            <div className="lane-line" aria-hidden="true" />
            <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
                <h2 id="contacto-title" className="display max-w-4xl text-[clamp(2.5rem,6vw,4.5rem)]">
                    {t.contact.title}
                </h2>
                <p className="mt-5 max-w-prose text-lg text-[#A3A7AE]">{t.contact.intro}</p>

                <a
                    href={`mailto:${links.email}`}
                    className="heading mt-14 block break-all text-[clamp(1.6rem,5vw,3.75rem)] text-lane underline decoration-2 underline-offset-[0.2em] [text-decoration-color:transparent] transition-[text-decoration-color] duration-150 hover:[text-decoration-color:currentColor]"
                >
                    {links.email}
                </a>

                <div className="mt-10 flex flex-wrap items-center gap-3">
                    <button type="button" onClick={copy} className="btn border border-white/20 text-[#ECEDE9] hover:border-white/60">
                        {/* Icon swap: both icons stacked, cross-fade + slight scale so the confirmation is noticed */}
                        <span className="relative h-4 w-4">
                            <Copy
                                className={`absolute inset-0 h-4 w-4 transition-[opacity,transform] duration-150 ease-out ${copied ? 'scale-75 opacity-0' : ''}`}
                            />
                            <Check
                                className={`absolute inset-0 h-4 w-4 text-lane transition-[opacity,transform] duration-150 ease-out ${copied ? '' : 'scale-75 opacity-0'}`}
                            />
                        </span>
                        <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
                    </button>
                    <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn border border-white/20 text-[#ECEDE9] hover:border-white/60">
                        <GithubIcon className="h-4 w-4" />
                        GitHub
                    </a>
                    <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn border border-white/20 text-[#ECEDE9] hover:border-white/60">
                        <LinkedinIcon className="h-4 w-4" />
                        LinkedIn
                    </a>
                </div>
            </div>
        </section>
    )
}
