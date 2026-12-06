'use client'

import { ArrowUpRight } from 'lucide-react'
import { featuredProjects, moreProjects } from '../lib/projects'
import { GithubIcon } from './BrandIcons'
import { useLanguage } from './LanguageProvider'
import { Reveal, Stagger, StaggerItem } from './motion/Reveal'
import { Tilt } from './motion/Tilt'
import ProjectPreview from './ProjectPreview'
import Section from './Section'

export default function Projects() {
    const { t } = useLanguage()
    const p = t.projects

    return (
        <Section id="proyectos" title={p.title} intro={p.intro}>
            <div className="space-y-8">
                {featuredProjects.map((project) => {
                    const text = p.items[project.id]
                    return (
                        <Reveal key={project.id} y={40}>
                            <Tilt max={4} spotlight className="glass group rounded-3xl">
                                <article className="grid gap-8 p-7 sm:p-10 md:grid-cols-[1.1fr_1fr] md:gap-12">
                                    <div className="[transform:translateZ(20px)]">
                                        <p className="text-sm text-muted">
                                            {text.kind}, {project.year}
                                        </p>
                                        <h3 className="heading mt-2 text-4xl transition-colors duration-300 group-hover:text-brand sm:text-5xl">
                                            {text.name ?? project.name}
                                        </h3>
                                        <p className="mt-5 max-w-prose leading-relaxed text-muted">{text.description}</p>
                                        <ul className="mt-6 space-y-2">
                                            {text.highlights.map((h) => (
                                                <li key={h} className="flex gap-3">
                                                    <span className="gradient-bar mt-[0.6em] h-1.5 w-3 shrink-0 rounded-full" aria-hidden="true" />
                                                    {h}
                                                </li>
                                            ))}
                                        </ul>
                                        <ul className="mt-6 flex flex-wrap gap-2">
                                            {project.stack.map((s) => (
                                                <li key={s} className="rounded-full border border-brand/20 bg-brand/[0.08] px-3 py-1 font-mono text-xs text-brand">
                                                    {s}
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="mt-7 flex gap-5 text-sm font-semibold">
                                            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
                                                <GithubIcon className="h-4 w-4" />
                                                {p.code}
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
                            </Tilt>
                        </Reveal>
                    )
                })}
            </div>

            <Reveal>
                <h3 className="heading mt-24 text-3xl">{p.moreTitle}</h3>
            </Reveal>
            <table className="mt-8 w-full text-left text-sm">
                <thead className="text-muted">
                    <tr className="border-b border-line">
                        <th scope="col" className="py-3 pr-4 font-medium">{p.columns.name}</th>
                        <th scope="col" className="hidden py-3 pr-4 font-medium sm:table-cell">{p.columns.what}</th>
                        <th scope="col" className="hidden py-3 pr-4 font-medium lg:table-cell">{p.columns.stack}</th>
                        <th scope="col" className="py-3 text-right font-medium">{p.columns.year}</th>
                    </tr>
                </thead>
                <Stagger as="tbody" gap={0.05}>
                    {moreProjects.map((project) => {
                        const text = p.more[project.id]
                        return (
                            <StaggerItem as="tr" key={project.id} className="group relative border-b border-line align-top transition-colors duration-200 hover:bg-brand/[0.04]">
                                <td className="py-4 pl-2 pr-4">
                                    {/* Underline that sweeps across the row on hover */}
                                    <span aria-hidden="true" className="gradient-bar absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                                    {/* The whole row is clickable through this stretched link */}
                                    <a
                                        href={project.live ?? project.repo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-semibold transition-colors group-hover:text-brand after:absolute after:inset-0 after:content-['']"
                                    >
                                        {text.name ?? project.name}
                                    </a>
                                    <p className="mt-1 text-muted sm:hidden">{text.description}</p>
                                </td>
                                <td className="hidden max-w-md py-4 pr-4 text-muted sm:table-cell">{text.description}</td>
                                <td className="hidden py-4 pr-4 font-mono text-xs text-muted lg:table-cell">{project.stack.join(', ')}</td>
                                <td className="py-4 pr-2 text-right tabular-nums">
                                    <span className="inline-flex items-center gap-1">
                                        {project.year}
                                        <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                                    </span>
                                </td>
                            </StaggerItem>
                        )
                    })}
                </Stagger>
            </table>
        </Section>
    )
}
