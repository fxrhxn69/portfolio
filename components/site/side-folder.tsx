"use client"

import * as React from "react"
import GlassFolder, { type FolderFile } from "@/components/ui/glass-folder-cards"
import { artFor } from "@/lib/art"
import type { SideProject } from "@/lib/content"

/** A "Got bored?" folder: same glass object as the work, but every file links out. */
export default function SideFolder({ project, index }: { project: SideProject; index: number }) {
  const wrap = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(320)

  React.useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(Math.min(340, entry.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const art = artFor(project.art)
  const files: FolderFile[] = [
    { name: project.category, meta: "About", href: project.url },
    { name: project.cta, meta: "Open", href: project.url, ...(project.sheet ? { image: project.sheet } : { art }) },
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
        <h3 className="text-[19px] tracking-tight text-foreground">{project.title}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-secondary-label">{project.summary}</p>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-11 items-center gap-1 text-[15px] text-blue hover:underline hover:underline-offset-4"
        >
          {project.cta}
          <span aria-hidden="true">&nbsp;↗</span>
          <span className="sr-only">: {project.title} (opens in a new tab)</span>
        </a>
      </div>
    </article>
  )
}
