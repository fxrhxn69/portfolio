"use client"

import * as React from "react"
import DriftWall from "@/components/ui/drift-wall"
import type { Shot } from "@/lib/content"

const MAX_TILES = 40
const LEAD = 12

/**
 * An animated preview wall of a project's designs, drifting in 3D.
 * Tiles lift on hover but never open anything: the page stays scroll-only.
 * Large sets are sampled evenly so the wall stays light.
 */
export default function ProjectDrift({ title, shots }: { title: string; shots: Shot[] }) {
  const [compact, setCompact] = React.useState(false)
  const wrap = React.useRef<HTMLDivElement>(null)

  // The wall is decorative (the full grid below carries the work), so its tiles
  // stay out of the Tab order, including tiles it adds when it resizes.
  React.useEffect(() => {
    const el = wrap.current
    if (!el) return
    const untab = () => el.querySelectorAll("[tabindex]").forEach((t) => t.setAttribute("tabindex", "-1"))
    untab()
    const mo = new MutationObserver(untab)
    mo.observe(el, { childList: true, subtree: true })
    return () => mo.disconnect()
  }, [])

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)")
    const update = () => setCompact(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const items = React.useMemo(() => {
    // The first pieces of a project are its highlights: always show them, then sample the rest.
    const picked: Shot[] = shots.slice(0, LEAD)
    const rest = shots.slice(LEAD)
    const step = Math.max(1, rest.length / Math.max(1, MAX_TILES - picked.length))
    for (let i = 0; i < rest.length && picked.length < MAX_TILES; i += step) picked.push(rest[Math.floor(i)])
    return picked.map((s, i) => ({ image: s.src, title: `${title}, preview ${i + 1}`, href: undefined }))
  }, [shots, title])

  if (items.length < 4) return null

  return (
    <div ref={wrap} aria-hidden="true" className="h-[420px] w-full sm:h-[560px]">
      <DriftWall
        items={items}
        columns={compact ? 4 : 7}
        tileWidth={compact ? 132 : 176}
        tileHeight={compact ? 165 : 220}
        gap={8}
        radius={10}
        tilt={14}
        turn={-12}
        roll={-6}
        perspective={1200}
        depth={260}
        speed={22}
        direction="up"
        variance={0.5}
        parallax={0.8}
        lift={48}
        fade={0.45}
        dim={0.75}
        overlayColor="#000000"
        className=""
        style={undefined}
      />
    </div>
  )
}
