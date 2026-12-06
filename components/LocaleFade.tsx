'use client'

import { useAnimate } from 'motion/react'
import { useEffect, useRef, type ReactNode } from 'react'
import { useLanguage } from './LanguageProvider'

/**
 * Short fade when the language changes, so the text swap does not look like a glitch.
 * It animates opacity on the same element instead of remounting, so scroll reveals keep their state.
 */
export default function LocaleFade({ children }: { children: ReactNode }) {
    const { locale } = useLanguage()
    const [scope, animate] = useAnimate<HTMLDivElement>()
    const first = useRef(true)

    useEffect(() => {
        if (first.current) {
            first.current = false
            return
        }
        animate(scope.current, { opacity: [0.25, 1] }, { duration: 0.35, ease: [0.23, 1, 0.32, 1] })
    }, [locale, animate, scope])

    return <div ref={scope}>{children}</div>
}
