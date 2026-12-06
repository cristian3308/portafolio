'use client'

import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

const TYPE_MS = 70
const DELETE_MS = 35
const HOLD_MS = 1800

/**
 * Types each role, holds it, deletes it, moves to the next.
 * Remount it (key) when the language changes so it starts clean in the new language.
 */
export default function TypedRoles({ roles }: { roles: string[] }) {
    const [index, setIndex] = useState(0)
    const [text, setText] = useState('')
    const [deleting, setDeleting] = useState(false)
    const reduce = useReducedMotion()

    useEffect(() => {
        if (reduce) return
        const word = roles[index % roles.length]
        let delay = deleting ? DELETE_MS : TYPE_MS
        let next: () => void

        if (!deleting && text === word) {
            delay = HOLD_MS
            next = () => setDeleting(true)
        } else if (deleting && text === '') {
            delay = 200
            next = () => {
                setDeleting(false)
                setIndex((i) => (i + 1) % roles.length)
            }
        } else {
            next = () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
        }

        const id = window.setTimeout(next, delay)
        return () => window.clearTimeout(id)
    }, [text, deleting, index, roles, reduce])

    return (
        <p className="font-mono text-base text-brand sm:text-lg">
            <span className="sr-only">{roles.join(', ')}</span>
            <span aria-hidden="true">
                {'> '}
                {reduce ? roles[0] : text}
                <span className="caret ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.2em] bg-brand" />
            </span>
        </p>
    )
}
