import type { Metadata, Viewport } from 'next'
import { Archivo, JetBrains_Mono } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/next'
import ThemeProvider from '../components/ThemeProvider'
import { LanguageProvider } from '../components/LanguageProvider'
import MotionProvider from '../components/MotionProvider'
import { SITE_URL } from '../lib/site'
import './globals.css'

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

const description =
    'Ingeniero de sistemas en Girardot, Colombia. Construyo sistemas POS, portales administrativos, apps móviles y herramientas con IA para negocios reales.'

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: 'Cristhian Campos, desarrollador full stack',
    description,
    keywords: ['Desarrollador full stack', 'Ingeniero de sistemas', 'Colombia', 'Next.js', 'TypeScript', 'POS', 'Kotlin', 'Python'],
    alternates: { canonical: '/' },
    openGraph: {
        title: 'Cristhian Campos, desarrollador full stack',
        description,
        url: '/',
        siteName: 'Cristhian Campos',
        locale: 'es_CO',
        type: 'website',
    },
    twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#F7F7FB' },
        { media: '(prefers-color-scheme: dark)', color: '#0A0A0F' },
    ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="es" suppressHydrationWarning className={`${archivo.variable} ${mono.variable}`}>
            <body className="font-sans">
                {/* Without JavaScript, Motion's initial hidden states would never animate in: show everything. */}
                <noscript>
                    <style>{`[style*="opacity:0"],[style*="opacity: 0"],[style*="translateY(110%)"]{opacity:1!important;transform:none!important}.printing{animation:none!important}`}</style>
                </noscript>
                <ThemeProvider>
                    <LanguageProvider>
                        <MotionProvider>{children}</MotionProvider>
                    </LanguageProvider>
                </ThemeProvider>
                <SpeedInsights />
                <Analytics />
            </body>
        </html>
    )
}
