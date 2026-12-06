const GH = 'https://github.com/cristian3308'

export type FeaturedId = 'pos' | 'gasportal' | 'miplata' | 'assistant'
export type MoreId =
    | 'familiar'
    | 'videos'
    | 'trading'
    | 'dollar'
    | 'bomba'
    | 'rates'
    | 'payroll'
    | 'shifts'
    | 'agent'

export interface Project<Id extends string> {
    id: Id
    name: string
    repo: string
    live?: string
    stack: string[]
    year: string
}

export const featuredProjects: Project<FeaturedId>[] = [
    {
        id: 'pos',
        name: 'Wilson POS',
        repo: `${GH}/wilson-pos-system_2`,
        stack: ['TypeScript', 'Next.js', 'Node.js', 'SQLite', 'Electron'],
        year: '2025–2026',
    },
    {
        id: 'gasportal',
        name: 'GasPortal',
        repo: `${GH}/gasportal`,
        stack: ['Next.js', 'TypeScript', 'Prisma', 'NextAuth'],
        year: '2026',
    },
    {
        id: 'miplata',
        name: 'MiPlata',
        repo: `${GH}/Aplicacion_Miplata`,
        stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Gemini API'],
        year: '2026',
    },
    {
        id: 'assistant',
        name: 'Asistente virtual',
        repo: `${GH}/asistente_virtual-v1`,
        stack: ['Python', 'Ollama', 'Electron', 'Telegram'],
        year: '2026',
    },
]

export const moreProjects: Project<MoreId>[] = [
    { id: 'familiar', name: 'Familiar Core', repo: `${GH}/familiar-desktop`, stack: ['Rust', 'Slint', 'Win32'], year: '2026' },
    { id: 'videos', name: 'Cybercrime Studio', repo: `${GH}/bot_videos`, stack: ['Python', 'AI', 'Docker'], year: '2026' },
    { id: 'trading', name: 'EUR/USD Bot', repo: `${GH}/bot_trading`, stack: ['Python', 'Neural networks', 'Docker'], year: '2026' },
    { id: 'shifts', name: 'Nómina Estación', repo: `${GH}/Nomina_Estacion`, stack: ['JavaScript', 'HTML', 'CSS'], year: '2026' },
    {
        id: 'bomba',
        name: 'Consolidado Bomba',
        repo: `${GH}/consolidado-bomba-web`,
        live: 'https://cristian3308.github.io/consolidado-bomba-web',
        stack: ['JavaScript', 'Firebase'],
        year: '2025',
    },
    { id: 'dollar', name: 'USD/COP', repo: `${GH}/prediccion_dolar`, stack: ['Python', 'PyTorch'], year: '2025' },
    { id: 'rates', name: 'Tasas financieras', repo: `${GH}/prediccion_tasavis`, stack: ['Python', 'PyTorch', 'Docker'], year: '2025' },
    { id: 'agent', name: 'Agente', repo: `${GH}/Agente`, stack: ['Python', 'AI'], year: '2025' },
    { id: 'payroll', name: 'Nómina', repo: `${GH}/Nomina`, stack: ['Python', 'Django', 'SQLite'], year: '2025' },
]

export const PROJECT_COUNT = featuredProjects.length + moreProjects.length

export const links = {
    github: GH,
    linkedin: 'https://linkedin.com/in/cristian3308',
    email: 'cristhiancampos187@gmail.com',
}
