"use client"

import * as React from "react"
import Link from "next/link"
import GlassFolder, { type FolderFile } from "@/components/ui/glass-folder-cards"
import { artFor } from "@/lib/art"
import type { Project } from "@/lib/content"

type Props = {
  project: Pick<
    Project,
    "slug" | "title" | "category" | "summary" | "period" | "art" | "seed" | "metrics" | "cover" | "picks" | "drive"
  >
  index: number
}

export default function ProjectFolder({ project, index }: Props) {
  const wrap = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(320)

  React.useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      setWidth(Math.round(Math.min(340, entry.contentRect.width)))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const href = `/work/${project.slug}`
  const lead = project.metrics[0]
  const [pickA, pickB] = project.picks ?? []
  const art = artFor(project.art)

  // Back of the stack first, front (nearest the glass) last.
  const files: FolderFile[] = [
    { name: "Overview", meta: project.category, href },
    {
      name: lead ? `${lead.value} ${lead.label.toLowerCase()}` : "Highlights",
      meta: "Result",
      href,
      ...(pickA ? { image: pickA } : {}),
    },
    { name: "Case study", meta: project.period, href, ...(pickB ? { image: pickB } : { art }) },
  ]

  return (
    <article className="flex flex-col">
      <div ref={wrap} className="flex w-full justify-center">
        <GlassFolder
          label={project.title}
          meta={project.category}
          tone="dark"
          art={art}
          image={project.cover}
          seed={project.seed}
          files={files}
          action="none"
          width={width}
          appearDelay={(index % 3) * 140}
        />
      </div>
      <div className="mt-6 px-1">
        <h3 className="text-[19px] tracking-tight text-foreground">
          <Link href={href} className="transition-colors hover:text-blue">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-secondary-label">{project.summary}</p>
        <Link
          href={href}
          className="mt-3 inline-flex min-h-11 items-center gap-1 text-[15px] text-blue hover:underline hover:underline-offset-4"
        >
          See More<span aria-hidden="true"> ›</span>
          <span className="sr-only">: {project.title}</span>
        </Link>
      </div>
    </article>
  )
}
