'use client'

import { useLanguage } from './LanguageProvider'

export default function Footer() {
    const { t } = useLanguage()
    return (
        <footer className="border-t border-line/70">
            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
                <p>© 2026 Cristhian Campos</p>
                <p>{t.footer.made}</p>
            </div>
        </footer>
    )
}
