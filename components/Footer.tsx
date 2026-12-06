'use client'

import { useLanguage } from './LanguageProvider'

export default function Footer() {
    const { t } = useLanguage()
    return (
        <footer className="bg-slot text-[#A3A7AE]">
            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 border-t border-white/10 px-5 py-8 text-sm sm:flex-row sm:px-8">
                <p>© 2026 Cristian</p>
                <p>{t.footer.made}</p>
            </div>
        </footer>
    )
}
