'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { AnimatePresence, motion } from 'motion/react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { useLanguage } from './LanguageProvider'
import { Magnetic } from './motion/Magnetic'

const EASE = [0.23, 1, 0.32, 1] as const

export default function Header({ hasCv }: { hasCv: boolean }) {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const [active, setActive] = useState('')
    const { resolvedTheme, setTheme } = useTheme()
    const { locale, t, toggleLocale } = useLanguage()

    const nav = [
        { label: t.nav.projects, href: '#proyectos' },
        { label: t.nav.experience, href: '#experiencia' },
        { label: t.nav.education, href: '#formacion' },
        { label: t.nav.about, href: '#sobre-mi' },
        { label: t.nav.contact, href: '#contacto' },
    ]

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })

        // Highlight the section that crosses the upper third of the screen.
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
            { rootMargin: '-30% 0px -60% 0px' },
        )
        document.querySelectorAll('main section[id]').forEach((el) => io.observe(el))

        return () => {
            window.removeEventListener('scroll', onScroll)
            io.disconnect()
        }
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
                <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                        key={locale}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.15 }}
                    >
                        {locale === 'es' ? 'EN' : 'ES'}
                    </motion.span>
                </AnimatePresence>
            </button>
            <button
                type="button"
                onClick={toggleTheme}
                aria-label={t.meta.theme}
                className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:text-ink"
            >
                <Sun className="hidden h-[18px] w-[18px] transition-transform duration-300 ease-out hover:rotate-45 dark:block" />
                <Moon className="h-[18px] w-[18px] transition-transform duration-300 ease-out hover:-rotate-12 dark:hidden" />
            </button>
        </>
    )

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
            className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
                scrolled || open ? 'border-line/70 bg-bg/75 backdrop-blur-xl' : 'border-transparent'
            }`}
        >
            <a
                href="#contenido"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:text-white"
            >
                {t.meta.skip}
            </a>
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
                <Magnetic strength={0.2}>
                    <a href="#" className="heading flex items-center gap-2.5 text-lg">
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand2 text-sm font-extrabold text-white">
                            C
                        </span>
                        <span>
                            Cristhian<span className="text-brand">.dev</span>
                        </span>
                    </a>
                </Magnetic>

                <div className="hidden items-center gap-1 lg:flex">
                    {nav.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                                active === item.href ? 'text-ink' : 'text-muted hover:text-ink'
                            }`}
                        >
                            {active === item.href && (
                                <motion.span
                                    layoutId="nav-pill"
                                    className="absolute inset-0 -z-10 rounded-full bg-brand/15"
                                    transition={{ type: 'spring', duration: 0.5, bounce: 0.2 }}
                                />
                            )}
                            {item.label}
                        </a>
                    ))}
                    <span className="mx-2 h-5 w-px bg-line" />
                    {controls}
                    {hasCv && (
                        <Magnetic strength={0.25} className="ml-2">
                            <a href="/cv.pdf" download className="btn-brand !py-2">
                                <Download className="h-4 w-4" />
                                {t.nav.cv}
                            </a>
                        </Magnetic>
                    )}
                </div>

                <div className="flex items-center lg:hidden">
                    {controls}
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={t.meta.menu}
                        className="grid h-10 w-10 place-items-center rounded-full"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={open ? 'x' : 'menu'}
                                initial={{ opacity: 0, rotate: -45 }}
                                animate={{ opacity: 1, rotate: 0 }}
                                exit={{ opacity: 0, rotate: 45 }}
                                transition={{ duration: 0.15 }}
                            >
                                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </motion.span>
                        </AnimatePresence>
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2, ease: EASE }}
                        className="border-t border-line/70 bg-bg/95 px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden"
                    >
                        {nav.map((item, i) => (
                            <motion.a
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.04 * i, duration: 0.25, ease: EASE }}
                                className="heading block border-b border-line/70 py-4 text-2xl"
                            >
                                {item.label}
                            </motion.a>
                        ))}
                        {hasCv && (
                            <a href="/cv.pdf" download className="btn-brand mt-6 w-full">
                                <Download className="h-4 w-4" />
                                {t.nav.cv}
                            </a>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    )
}
