import { existsSync } from 'node:fs'
import path from 'node:path'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import About from '../components/About'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

// The CV buttons only render once public/cv.pdf exists, so the site never links to a missing file.
const hasCv = existsSync(path.join(process.cwd(), 'public', 'cv.pdf'))

export default function Home() {
    return (
        <>
            <Header hasCv={hasCv} />
            <main id="contenido">
                <Hero />
                <Projects />
                <Experience />
                <About hasCv={hasCv} />
                <Contact />
            </main>
            <Footer />
        </>
    )
}
