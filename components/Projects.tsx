'use client'

import { ArrowUpRight } from 'lucide-react'
import { featuredProjects, moreProjects } from '../lib/projects'
import { useLanguage } from './LanguageProvider'
import ProjectPreview from './ProjectPreview'
import Section from './Section'

export default function Projects() {
    const { t } = useLanguage()
    const p = t.projects

    return (
        <Section id="proyectos" title={p.title} intro={p.intro}>
            <div className="divide-y divide-line border-y border-line">
                {featuredProjects.map((project) => {
                    const text = p.items[project.id]
                    return (
                        <article key={project.id} className="grid gap-8 py-12 md:grid-cols-[1.1fr_1fr] md:gap-14">
                            <div>
                                <p className="text-sm text-muted">
                                    {text.kind}, {project.year}
                                </p>
                                <h3 className="heading mt-2 text-4xl sm:text-5xl">{text.name ?? project.name}</h3>
                                <p className="mt-5 max-w-prose leading-relaxed text-muted">{text.description}</p>
                                <ul className="mt-6 space-y-2">
                                    {text.highlights.map((h) => (
                                        <li key={h} className="flex gap-3">
                                            <span className="mt-[0.6em] h-1.5 w-3 shrink-0 bg-lane" aria-hidden="true" />
                                            {h}
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-6 text-sm text-muted">{project.stack.join(', ')}</p>
                                <div className="mt-6 flex gap-5 text-sm font-semibold">
                                    <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                                        {p.code}
                                        <ArrowUpRight className="h-4 w-4" />
                                    </a>
                                    {project.live && (
                                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                                            {p.demo}
                                            <ArrowUpRight className="h-4 w-4" />
                                        </a>
                                    )}
                                </div>
                            </div>
                            <ProjectPreview id={project.id} />
                        </article>
                    )
                })}
            </div>

            <h3 className="heading mt-24 text-3xl">{p.moreTitle}</h3>
            <table className="mt-8 w-full text-left text-sm">
                <thead className="text-muted">
                    <tr className="border-b border-line">
                        <th scope="col" className="py-3 pr-4 font-medium">{p.columns.name}</th>
                        <th scope="col" className="hidden py-3 pr-4 font-medium sm:table-cell">{p.columns.what}</th>
                        <th scope="col" className="hidden py-3 pr-4 font-medium lg:table-cell">{p.columns.stack}</th>
                        <th scope="col" className="py-3 text-right font-medium">{p.columns.year}</th>
                    </tr>
                </thead>
                <tbody>
                    {moreProjects.map((project) => {
                        const text = p.more[project.id]
                        return (
                            <tr key={project.id} className="group relative border-b border-line align-top">
                                <td className="py-4 pr-4">
                                    {/* The whole row is clickable through this stretched link */}
                                    <a
                                        href={project.live ?? project.repo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-semibold after:absolute after:inset-0 after:content-['']"
                                    >
                                        {text.name ?? project.name}
                                    </a>
                                    <p className="mt-1 text-muted sm:hidden">{text.description}</p>
                                </td>
                                <td className="hidden max-w-md py-4 pr-4 text-muted sm:table-cell">{text.description}</td>
                                <td className="hidden py-4 pr-4 text-muted lg:table-cell">{project.stack.join(', ')}</td>
                                <td className="py-4 text-right tabular-nums">
                                    <span className="inline-flex items-center gap-1">
                                        {project.year}
                                        <ArrowUpRight className="h-4 w-4 text-muted transition-colors duration-150 group-hover:text-ink" />
                                    </span>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </Section>
    )
}
