import { existsSync } from 'node:fs'
import path from 'node:path'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import About from '../components/About'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import LocaleFade from '../components/LocaleFade'
import { Cursor } from '../components/motion/Cursor'
import { ScrollProgress } from '../components/motion/ScrollProgress'

// The CV buttons only render once public/cv.pdf exists, so the site never links to a missing file.
const hasCv = existsSync(path.join(process.cwd(), 'public', 'cv.pdf'))

export default function Home() {
    return (
        <>
            <ScrollProgress />
            <Cursor />
            <Header hasCv={hasCv} />
            <LocaleFade>
                <main id="contenido">
                    <Hero />
                    <Projects />
                    <Experience />
                    <About hasCv={hasCv} />
                    <Contact />
                </main>
                <Footer />
            </LocaleFade>
        </>
    )
}
