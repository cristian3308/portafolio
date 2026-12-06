'use client'

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { translations, type Dict, type Locale } from '../lib/translations'

const STORAGE_KEY = 'locale'

interface LanguageContextType {
    locale: Locale
    t: Dict
    toggleLocale: () => void
}

const LanguageContext = createContext<LanguageContextType>({
    locale: 'es',
    t: translations.es,
    toggleLocale: () => {},
})

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [locale, setLocale] = useState<Locale>('es')

    // Restore the visitor's choice; fall back to the browser language on a first visit.
    useEffect(() => {
        const stored = window.localStorage.getItem(STORAGE_KEY)
        const initial: Locale =
            stored === 'en' || stored === 'es' ? stored : navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
        // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only state after hydration
        setLocale(initial)
    }, [])

    useEffect(() => {
        document.documentElement.lang = locale
    }, [locale])

    const toggleLocale = useCallback(() => {
        setLocale((prev) => {
            const next = prev === 'es' ? 'en' : 'es'
            window.localStorage.setItem(STORAGE_KEY, next)
            return next
        })
    }, [])

    return (
        <LanguageContext.Provider value={{ locale, t: translations[locale], toggleLocale }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    return useContext(LanguageContext)
}
