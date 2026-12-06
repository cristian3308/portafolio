import type { FeaturedId, MoreId } from './projects'

export type Locale = 'es' | 'en'

interface FeaturedText {
    name?: string
    kind: string
    description: string
    highlights: string[]
}

export interface TimelineItem {
    period: string
    title: string
    place: string
    description: string
}

const MARQUEE = [
    ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'SQLite', 'Firebase', 'Electron'],
    ['Python', 'PyTorch', 'Ollama', 'Gemini API', 'Django', 'Docker', 'Kotlin', 'Jetpack Compose', 'Rust', 'Git'],
]

export interface Dict {
    meta: { switchTo: string; theme: string; menu: string; skip: string }
    nav: { projects: string; experience: string; education: string; about: string; contact: string; cv: string }
    hero: {
        available: string
        name: string
        title: string[]
        roles: string[]
        stats: { value: number | string; suffix?: string; label: string }[]
        intro: string
        primary: string
        secondary: string
        ticket: {
            heading: string
            number: string
            role: string
            rows: [string, string][]
            statusLabel: string
            status: string
            thanks: string
        }
    }
    projects: {
        title: string
        intro: string
        code: string
        demo: string
        moreTitle: string
        columns: { name: string; what: string; stack: string; year: string }
        items: Record<FeaturedId, FeaturedText>
        more: Record<MoreId, { name?: string; description: string }>
        preview: {
            pos: { plate: string; in: string; out: string; total: string }
            gas: { sales: string; days: string[] }
            plata: { available: string; month: string }
            assistant: { question: string; answer: string }
        }
    }
    experience: { title: string; items: TimelineItem[] }
    education: { title: string; items: TimelineItem[] }
    about: {
        title: string
        bio: string[]
        marquee: string[][]
        toolsTitle: string
        tools: { group: string; items: string[] }[]
    }
    contact: {
        title: string
        intro: string
        copy: string
        copied: string
        write: string
    }
    footer: { made: string }
}

const es: Dict = {
    meta: {
        switchTo: 'Ver en inglés',
        theme: 'Cambiar tema claro u oscuro',
        menu: 'Abrir menú',
        skip: 'Saltar al contenido',
    },
    nav: {
        projects: 'Proyectos',
        experience: 'Experiencia',
        education: 'Formación',
        about: 'Sobre mí',
        contact: 'Contacto',
        cv: 'Descargar CV',
    },
    hero: {
        available: 'Disponible para nuevos proyectos',
        name: 'Cristhian Campos',
        title: ['Hago software', 'que los negocios', 'usan todos', 'los días.'],
        roles: ['Desarrollador full stack', 'Ingeniero de sistemas', 'Python e IA', 'Apps móviles con Kotlin'],
        stats: [
            { value: '{count}', label: 'proyectos publicados' },
            { value: 3, suffix: '+', label: 'años construyendo software' },
            { value: 'B2', label: 'nivel de inglés' },
        ],
        intro:
            'Ingeniero de sistemas en Girardot, Colombia. Construyo sistemas POS, portales administrativos, apps móviles y herramientas con IA para negocios reales: parqueaderos, lavaderos y estaciones de servicio.',
        primary: 'Ver proyectos',
        secondary: 'Escríbeme',
        ticket: {
            heading: 'Ticket de presentación',
            number: 'N.º 0001',
            role: 'Ingeniero de sistemas',
            rows: [
                ['Proyectos', '{count}'],
                ['Lenguajes', 'TS, Python, Kotlin, Rust'],
                ['Base', 'Girardot, Colombia'],
                ['Inglés', 'B2'],
            ],
            statusLabel: 'Estado',
            status: 'Disponible',
            thanks: 'Gracias por su visita',
        },
    },
    projects: {
        title: 'Proyectos',
        intro: 'Software en uso o construido para resolver un problema concreto. Todo el código está en GitHub.',
        code: 'Ver código',
        demo: 'Abrir demo',
        moreTitle: 'Más proyectos',
        columns: { name: 'Proyecto', what: 'Qué hace', stack: 'Stack', year: 'Año' },
        items: {
            pos: {
                kind: 'Parqueadero y lavadero',
                description:
                    'Registra la entrada y salida de vehículos, calcula la tarifa por tiempo y tipo de vehículo, imprime tickets térmicos y cierra la caja al final del día. Corre como app de escritorio con base de datos local.',
                highlights: ['Tickets térmicos y cierre de caja', 'Tarifas por tipo de vehículo', 'Reportes en tiempo real'],
            },
            gasportal: {
                kind: 'Estaciones de servicio',
                description:
                    'Portal administrativo que reúne ventas, inventario, nómina, pagos y archivos de una estación en un solo panel, con registro de usuarios e inicio de sesión.',
                highlights: ['Ventas, inventario y nómina', 'Gestor de archivos por carpetas', 'Base de datos con Prisma'],
            },
            miplata: {
                kind: 'App Android de finanzas',
                description:
                    'Registra ingresos y gastos en pesos, calcula cuánto puedes gastar este mes, envía recordatorios de pagos y responde preguntas sobre tus finanzas con un asistente.',
                highlights: ['Disponible para gastar, calculado a diario', 'Widget y recordatorios', 'Asistente con Gemini'],
            },
            assistant: {
                kind: 'Asistente personal para Windows',
                description:
                    'Combina un modelo local en la GPU con modelos en la nube. Conversa por texto o voz, recuerda lo que le cuentas, usa herramientas del PC con permisos y se controla también desde Telegram.',
                highlights: ['Modelo local con Ollama', 'Voz, memoria y herramientas', 'Avatar animado que habla'],
            },
        },
        more: {
            familiar: { description: 'Barra superior, dock y widgets para Windows 11 en un solo binario nativo que usa unos 21 MB de RAM.' },
            videos: { description: 'Genera videos verticales de principio a fin: guion con IA, voz, subtítulos y subida a YouTube y TikTok.' },
            trading: { name: 'Bot EUR/USD', description: 'Red neuronal que aprende en vivo, con gestión de riesgo por volatilidad y backtesting.' },
            shifts: { description: 'Turnos rotativos y horarios de una estación de servicio, con rotación automática.' },
            bomba: { description: 'Gestión de cobros con reportes en Excel y PDF, Firestore y modo sin conexión.' },
            dollar: { name: 'Predicción USD/COP', description: 'Modelo híbrido que predice la tasa del dólar en Colombia.' },
            rates: { description: 'Predicción de tasas financieras con simulador y entrenamiento en Docker.' },
            agent: { name: 'Agente IA', description: 'Agente en Python que automatiza tareas repetitivas.' },
            payroll: { name: 'Nómina con Django', description: 'Nómina y empleados con panel de administración.' },
        },
        preview: {
            pos: { plate: 'Placa', in: 'Entrada', out: 'Salida', total: 'Total' },
            gas: { sales: 'Ventas de la semana', days: ['L', 'M', 'M', 'J', 'V', 'S', 'D'] },
            plata: { available: 'Disponible para gastar', month: 'quedan 12 días del mes' },
            assistant: { question: '¿Qué tengo pendiente hoy?', answer: 'Tres cosas: pagar el internet, revisar el cierre de caja y llamar a Andrés a las 4.' },
        },
    },
    experience: {
        title: 'Experiencia',
        items: [
            {
                period: '2024 — hoy',
                title: 'Desarrollador full stack',
                place: 'Freelance y proyectos propios',
                description:
                    'POS, portales administrativos y apps móviles para parqueaderos, lavaderos y estaciones de servicio, desde el levantamiento de requisitos hasta la instalación.',
            },
            {
                period: '2024 — 2025',
                title: 'Ingeniero de sistemas',
                place: 'Wilson Cars & Wash',
                description:
                    'Diseñé y construí el POS del negocio: ingreso y salida de vehículos, cierres de caja, tickets térmicos, reportes en tiempo real y app de escritorio con Electron.',
            },
            {
                period: '2023 — 2024',
                title: 'Desarrollador Python y científico de datos',
                place: 'Proyectos de investigación',
                description:
                    'Modelos de predicción para la tasa USD/COP y tasas financieras con PyTorch, empaquetados con Docker para entrenar y desplegar.',
            },
        ],
    },
    education: {
        title: 'Formación',
        items: [
            {
                period: '2021 — 2026',
                title: 'Ingeniería de Sistemas',
                place: 'Universidad Piloto de Colombia, Seccional Alto del Magdalena (Girardot)',
                description: 'Programación orientada a objetos, bases de datos, desarrollo web, análisis de datos e inteligencia artificial.',
            },
            {
                period: '2025',
                title: 'Inteligencia Artificial, Explorador G50-1P',
                place: 'Tech Talento (Girardot)',
                description: 'Fundamentos de IA y aprendizaje automático aplicados a casos reales.',
            },
            {
                period: '2021 — 2022',
                title: 'Inglés B2',
                place: 'Oxford Centre (Ibagué)',
                description: 'Nivel intermedio alto: leo documentación técnica y me comunico en inglés.',
            },
        ],
    },
    about: {
        title: 'Sobre mí',
        bio: [
            'Me gusta el software que alguien abre al empezar su jornada y usa hasta cerrar caja. Por eso la mayoría de mis proyectos nacen en negocios reales: parqueaderos, lavaderos y estaciones de servicio con procesos que se podían automatizar.',
            'Trabajo de punta a punta: hablo con quien va a usar el sistema, diseño la interfaz, escribo el backend y lo dejo instalado. Últimamente exploro IA local y apps nativas en Kotlin y Rust.',
        ],
        marquee: MARQUEE,
        toolsTitle: 'Con qué trabajo',
        tools: [
            { group: 'Web', items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'] },
            { group: 'Backend y datos', items: ['Node.js', 'Express', 'Prisma', 'SQLite', 'Firebase', 'Django'] },
            { group: 'Móvil y escritorio', items: ['Kotlin', 'Jetpack Compose', 'Electron', 'Rust'] },
            { group: 'IA', items: ['Python', 'PyTorch', 'Ollama', 'Gemini API'] },
        ],
    },
    contact: {
        title: '¿Tu negocio necesita software?',
        intro: 'Cuéntame qué quieres resolver y conversamos.',
        copy: 'Copiar correo',
        copied: 'Correo copiado',
        write: 'Escribir correo',
    },
    footer: { made: 'Hecho con Next.js y desplegado en Vercel.' },
}

const en: Dict = {
    meta: {
        switchTo: 'Ver en español',
        theme: 'Toggle light or dark theme',
        menu: 'Open menu',
        skip: 'Skip to content',
    },
    nav: {
        projects: 'Projects',
        experience: 'Experience',
        education: 'Education',
        about: 'About',
        contact: 'Contact',
        cv: 'Download CV',
    },
    hero: {
        available: 'Available for new projects',
        name: 'Cristhian Campos',
        title: ['I build software', 'that businesses', 'use every day.'],
        roles: ['Full stack developer', 'Systems engineer', 'Python and AI', 'Mobile apps with Kotlin'],
        stats: [
            { value: '{count}', label: 'published projects' },
            { value: 3, suffix: '+', label: 'years building software' },
            { value: 'B2', label: 'English level' },
        ],
        intro:
            "Systems engineer in Girardot, Colombia. I build POS systems, admin portals, mobile apps and AI tools for real businesses: parking lots, car washes and gas stations.",
        primary: 'See projects',
        secondary: 'Email me',
        ticket: {
            heading: 'Introduction ticket',
            number: 'No. 0001',
            role: 'Systems engineer',
            rows: [
                ['Projects', '{count}'],
                ['Languages', 'TS, Python, Kotlin, Rust'],
                ['Based in', 'Girardot, Colombia'],
                ['English', 'B2'],
            ],
            statusLabel: 'Status',
            status: 'Available',
            thanks: 'Thanks for visiting',
        },
    },
    projects: {
        title: 'Projects',
        intro: 'Software in use, or built to solve a specific problem. All the code is on GitHub.',
        code: 'View code',
        demo: 'Open demo',
        moreTitle: 'More projects',
        columns: { name: 'Project', what: 'What it does', stack: 'Stack', year: 'Year' },
        items: {
            pos: {
                kind: 'Parking lot and car wash',
                description:
                    'Logs vehicles in and out, prices each stay by time and vehicle type, prints thermal tickets and closes the till at the end of the day. Runs as a desktop app with a local database.',
                highlights: ['Thermal tickets and till closing', 'Rates by vehicle type', 'Live reports'],
            },
            gasportal: {
                kind: 'Gas stations',
                description:
                    "Admin portal that brings a station's sales, inventory, payroll, payments and files into one dashboard, with user sign-up and sign-in.",
                highlights: ['Sales, inventory and payroll', 'Folder-based file manager', 'Prisma database'],
            },
            miplata: {
                kind: 'Android finance app',
                description:
                    'Tracks income and spending in Colombian pesos, works out how much you can still spend this month, reminds you of bills and answers questions about your money.',
                highlights: ['Safe-to-spend, updated daily', 'Home screen widget and reminders', 'Gemini-powered assistant'],
            },
            assistant: {
                name: 'Virtual assistant',
                kind: 'Personal assistant for Windows',
                description:
                    'Pairs a local model on the GPU with cloud models. Talks by text or voice, remembers what you tell it, uses PC tools with permission and can be driven from Telegram.',
                highlights: ['Local model with Ollama', 'Voice, memory and tools', 'Animated talking avatar'],
            },
        },
        more: {
            familiar: { description: 'Top bar, dock and widgets for Windows 11 in a single native binary using about 21 MB of RAM.' },
            videos: { description: 'Makes vertical videos end to end: AI script, voice, captions and upload to YouTube and TikTok.' },
            trading: { name: 'EUR/USD bot', description: 'Neural network that learns live, with volatility-based risk management and backtesting.' },
            shifts: { name: 'Station shifts', description: 'Rotating shifts and schedules for a gas station, rotated automatically.' },
            bomba: { description: 'Billing management with Excel and PDF reports, Firestore and offline mode.' },
            dollar: { name: 'USD/COP forecast', description: 'Hybrid model that forecasts the Colombian peso exchange rate.' },
            rates: { name: 'Rate forecasting', description: 'Financial rate forecasting with a simulator and Docker-based training.' },
            agent: { name: 'AI agent', description: 'Python agent that automates repetitive tasks.' },
            payroll: { name: 'Django payroll', description: 'Payroll and employee records with an admin panel.' },
        },
        preview: {
            pos: { plate: 'Plate', in: 'In', out: 'Out', total: 'Total' },
            gas: { sales: 'Sales this week', days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'] },
            plata: { available: 'Safe to spend', month: '12 days left this month' },
            assistant: { question: 'What do I have on today?', answer: 'Three things: pay the internet bill, check the till closing and call Andrés at 4.' },
        },
    },
    experience: {
        title: 'Experience',
        items: [
            {
                period: '2024 — now',
                title: 'Full stack developer',
                place: 'Freelance and own projects',
                description:
                    'POS systems, admin portals and mobile apps for parking lots, car washes and gas stations, from gathering requirements to installing on site.',
            },
            {
                period: '2024 — 2025',
                title: 'Systems engineer',
                place: 'Wilson Cars & Wash',
                description:
                    "Designed and built the business's POS: vehicle check-in and check-out, till closings, thermal tickets, live reports and an Electron desktop app.",
            },
            {
                period: '2023 — 2024',
                title: 'Python developer and data scientist',
                place: 'Research projects',
                description:
                    'Forecasting models for the USD/COP exchange rate and financial rates with PyTorch, packaged with Docker for training and deployment.',
            },
        ],
    },
    education: {
        title: 'Education',
        items: [
            {
                period: '2021 — 2026',
                title: 'Systems Engineering',
                place: 'Universidad Piloto de Colombia, Alto del Magdalena campus (Girardot)',
                description: 'Object-oriented programming, databases, web development, data analysis and artificial intelligence.',
            },
            {
                period: '2025',
                title: 'Artificial Intelligence, Explorer G50-1P',
                place: 'Tech Talento (Girardot)',
                description: 'AI and machine learning fundamentals applied to real cases.',
            },
            {
                period: '2021 — 2022',
                title: 'English B2',
                place: 'Oxford Centre (Ibagué)',
                description: 'Upper intermediate: I read technical documentation and communicate in English.',
            },
        ],
    },
    about: {
        title: 'About',
        bio: [
            'I like software that someone opens at the start of their shift and uses until the till is closed. That is why most of my projects come from real businesses: parking lots, car washes and gas stations with processes that could be automated.',
            'I work end to end: I talk to the people who will use the system, design the interface, write the backend and install it. Lately I have been exploring local AI and native apps in Kotlin and Rust.',
        ],
        marquee: MARQUEE,
        toolsTitle: 'What I work with',
        tools: [
            { group: 'Web', items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'] },
            { group: 'Backend and data', items: ['Node.js', 'Express', 'Prisma', 'SQLite', 'Firebase', 'Django'] },
            { group: 'Mobile and desktop', items: ['Kotlin', 'Jetpack Compose', 'Electron', 'Rust'] },
            { group: 'AI', items: ['Python', 'PyTorch', 'Ollama', 'Gemini API'] },
        ],
    },
    contact: {
        title: 'Does your business need software?',
        intro: 'Tell me what you want to solve and let’s talk.',
        copy: 'Copy email',
        copied: 'Email copied',
        write: 'Write an email',
    },
    footer: { made: 'Built with Next.js, deployed on Vercel.' },
}

export const translations: Record<Locale, Dict> = { es, en }
