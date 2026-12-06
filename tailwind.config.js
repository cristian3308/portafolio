/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

module.exports = {
    content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
    darkMode: 'class',
    // Touch screens fire :hover on tap and leave it stuck; only apply hover styles where hover exists.
    future: { hoverOnlyWhenSupported: true },
    theme: {
        extend: {
            colors: {
                bg: token('bg'),
                surface: token('surface'),
                ink: token('ink'),
                muted: token('muted'),
                line: token('line'),
                slot: token('slot'),
                brand: token('brand'),
                brand2: token('brand2'),
                lane: '#F2C230',
                paper: '#FBFBF7',
                thermal: '#1D1E20',
            },
            fontFamily: {
                sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
                mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
            },
            transitionTimingFunction: {
                out: 'cubic-bezier(0.23, 1, 0.32, 1)',
            },
            maxWidth: {
                prose: '62ch',
            },
        },
    },
    plugins: [],
}
