/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

module.exports = {
    content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                bg: token('bg'),
                surface: token('surface'),
                ink: token('ink'),
                muted: token('muted'),
                line: token('line'),
                lane: token('lane'),
                slot: token('slot'),
                paper: '#FBFBF7',
                thermal: '#1D1E20',
            },
            fontFamily: {
                sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
                mono: ['var(--font-martian)', 'ui-monospace', 'monospace'],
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
