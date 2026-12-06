import type { Metadata, Viewport } from 'next'
import { Archivo, Martian_Mono } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/next'
import ThemeProvider from '../components/ThemeProvider'
import { LanguageProvider } from '../components/LanguageProvider'
import { SITE_URL } from '../lib/site'
import './globals.css'

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' })
const martian = Martian_Mono({ subsets: ['latin'], variable: '--font-martian', display: 'swap' })

const description =
    'Ingeniero de sistemas en Colombia. Construyo sistemas POS, portales administrativos, apps móviles y herramientas con IA para negocios reales.'

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: 'Cristian, desarrollador full stack',
    description,
    keywords: ['Desarrollador full stack', 'Ingeniero de sistemas', 'Colombia', 'Next.js', 'TypeScript', 'POS', 'Kotlin', 'Python'],
    alternates: { canonical: '/' },
    openGraph: {
        title: 'Cristian, desarrollador full stack',
        description,
        url: '/',
        siteName: 'Cristian',
        locale: 'es_CO',
        type: 'website',
    },
    twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#E6E7E3' },
        { media: '(prefers-color-scheme: dark)', color: '#1B1D21' },
    ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="es" suppressHydrationWarning className={`${archivo.variable} ${martian.variable}`}>
            <body className="font-sans">
                <ThemeProvider>
                    <LanguageProvider>{children}</LanguageProvider>
                </ThemeProvider>
                <SpeedInsights />
                <Analytics />
            </body>
        </html>
    )
}
