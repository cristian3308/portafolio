'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

export default function Header({ hasCv }: { hasCv: boolean }) {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const { resolvedTheme, setTheme } = useTheme()
    const { locale, t, toggleLocale } = useLanguage()

    const nav = [
        { label: t.nav.projects, href: '#proyectos' },
        { label: t.nav.experience, href: '#experiencia' },
        { label: t.nav.about, href: '#sobre-mi' },
        { label: t.nav.contact, href: '#contacto' },
    ]

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open])

    const toggleTheme = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')

    const controls = (
        <>
            <button
                type="button"
                onClick={toggleLocale}
                aria-label={t.meta.switchTo}
                className="grid h-10 min-w-10 place-items-center rounded-full px-2 text-xs font-bold text-muted transition-colors hover:text-ink"
            >
                {locale === 'es' ? 'EN' : 'ES'}
            </button>
            <button
                type="button"
                onClick={toggleTheme}
                aria-label={t.meta.theme}
                className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:text-ink"
            >
                <Sun className="hidden h-[18px] w-[18px] dark:block" />
                <Moon className="h-[18px] w-[18px] dark:hidden" />
            </button>
        </>
    )

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200 ${
                scrolled || open ? 'border-line bg-bg/90 backdrop-blur-md' : 'border-transparent'
            }`}
        >
            <a
                href="#contenido"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-lane focus:px-4 focus:py-2 focus:text-sm focus:text-[#15171A]"
            >
                {t.meta.skip}
            </a>
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
                <a href="#" className="heading text-lg">
                    Cristian
                </a>

                <div className="hidden items-center gap-1 md:flex">
                    {nav.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                        >
                            {item.label}
                        </a>
                    ))}
                    <span className="mx-2 h-5 w-px bg-line" />
                    {controls}
                    {hasCv && (
                        <a href="/cv.pdf" download className="btn-brand ml-2 !py-2">
                            <Download className="h-4 w-4" />
                            {t.nav.cv}
                        </a>
                    )}
                </div>

                <div className="flex items-center md:hidden">
                    {controls}
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={t.meta.menu}
                        className="grid h-10 w-10 place-items-center rounded-full"
                    >
                        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </nav>

            {/* Mobile menu: opacity + short drop, 200ms ease-out; stays mounted so it can animate out */}
            <div
                id="mobile-menu"
                inert={!open}
                className={`border-t border-line bg-bg px-5 pb-6 pt-2 transition-[opacity,transform] duration-200 ease-out md:hidden ${
                    open ? 'translate-y-0 opacity-100' : 'pointer-events-none absolute inset-x-0 -translate-y-2 opacity-0'
                }`}
            >
                {nav.map((item) => (
                    <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="heading block border-b border-line py-4 text-2xl"
                    >
                        {item.label}
                    </a>
                ))}
                {hasCv && (
                    <a href="/cv.pdf" download className="btn-brand mt-6 w-full">
                        <Download className="h-4 w-4" />
                        {t.nav.cv}
                    </a>
                )}
            </div>
        </header>
    )
}
