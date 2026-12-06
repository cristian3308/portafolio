'use client'

import { MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'

/** Visitors with "reduce motion" get opacity changes only; transforms are skipped everywhere. */
export default function MotionProvider({ children }: { children: ReactNode }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
