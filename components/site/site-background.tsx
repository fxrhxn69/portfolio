"use client"

import * as React from "react"
import SoftAurora from "@/components/ui/soft-aurora"

/**
 * Fixed, full-viewport aurora in dark blues. Full strength behind the hero,
 * then it dims as you scroll so body text always sits on a quiet surface.
 * `spectrum={0}` keeps it pure blue (the default blends in a rainbow).
 */
export default function SiteBackground() {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const h = window.innerHeight || 1
      const t = Math.min(1, Math.max(0, window.scrollY / (h * 0.8)))
      el.style.opacity = String(1 - t * 0.7)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <SoftAurora
        speed={0.6}
        scale={1.5}
        brightness={1.1}
        color1="#1e3a8a"
        color2="#1d4ed8"
        bandHeight={0.62}
        bandSpread={1}
        enableMouseInteraction
        mouseInfluence={0.25}
        spectrum={0}
        colorSpeed={1}
        noiseFrequency={2.5}
        noiseAmplitude={1}
        tilt={0}
        octaveDecay={0.1}
        layerOffset={0}
        clickPulse
        intro
        lightMode={false}
        style={undefined}
      />
      {/* Keeps the left column, where the hero copy sits, readable. */}
      <div className="absolute inset-0 bg-[radial-gradient(110%_90%_at_0%_60%,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.2)_55%,rgba(0,0,0,0)_100%)]" />
    </div>
  )
}
