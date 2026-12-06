'use client'

import { useReducedMotion } from 'motion/react'
import { useSyncExternalStore } from 'react'

const QUERY = '(hover: hover) and (pointer: fine)'

function subscribe(onChange: () => void) {
    const mq = window.matchMedia(QUERY)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
}

/** True only on devices with a precise, hovering pointer (mouse/trackpad). False on the server and on touch. */
export function usePointerFine(): boolean {
    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(QUERY).matches,
        () => false,
    )
}

/**
 * Pointer-driven motion (tilt, magnetic, cursor springs) is allowed only on a fine pointer
 * and when the visitor has not asked to reduce motion. Springs ignore MotionConfig, so check here.
 */
export function useMotionAllowed(): boolean {
    const fine = usePointerFine()
    const reduce = useReducedMotion()
    return fine && !reduce
}
