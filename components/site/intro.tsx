"use client"

import * as React from "react"
import TextType from "@/components/ui/text-type"
import SpecularButton from "@/components/ui/specular-button"

const LINE = "Ready to enter the realm?"
const SEEN_KEY = "fa-intro-seen"
const INITIAL_DELAY = 500
const TYPING_SPEED = 70
/** When the line has finished typing and the button should appear. */
const READY_AT = INITIAL_DELAY + LINE.length * TYPING_SPEED + 350
const EXIT_MS = 800

type Phase = "typing" | "ready" | "leaving" | "gone"

/**
 * Full-screen intro over the aurora: the question types itself out, then a
 * "Yes" button appears. Yes, a scroll or a swipe enters the site. Plays once
 * per browser session, and never when arriving on a section link (/#work).
 */
export default function Intro() {
  const [phase, setPhase] = React.useState<Phase>("typing")
  const dialogRef = React.useRef<HTMLDivElement>(null)

  // Decide on mount whether to play (sessionStorage and the URL only exist in the browser).
  React.useEffect(() => {
    const seen = sessionStorage.getItem(SEEN_KEY) === "1"
    if (seen || window.location.hash) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing with browser-only state on mount
      setPhase("gone")
      return
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const t = window.setTimeout(() => setPhase("ready"), reduced ? 0 : READY_AT)
    return () => window.clearTimeout(t)
  }, [])

  const enter = React.useCallback(() => {
    sessionStorage.setItem(SEEN_KEY, "1")
    setPhase("leaving")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.setTimeout(() => setPhase("gone"), reduced ? 0 : EXIT_MS)
  }, [])

  // Lock page scroll while the intro is up.
  React.useEffect(() => {
    if (phase === "gone") return
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = "hidden"
    return () => {
      html.style.overflow = prev
    }
  }, [phase])

  // Once the question is asked, Yes, a scroll or a swipe answers it.
  React.useEffect(() => {
    if (phase !== "ready") return
    // Focus lands in the dialog without a ring; Tab reaches Yes, Enter on it enters.
    dialogRef.current?.focus({ preventScroll: true })
    let startY = 0
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > 8) enter()
    }
    const onTouchStart = (e: TouchEvent) => {
      startY = e.touches[0]?.clientY ?? 0
    }
    const onTouchMove = (e: TouchEvent) => {
      if (Math.abs((e.touches[0]?.clientY ?? 0) - startY) > 30) enter()
    }
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", "Escape"].includes(e.key)) enter()
    }
    window.addEventListener("wheel", onWheel, { passive: true })
    window.addEventListener("touchstart", onTouchStart, { passive: true })
    window.addEventListener("touchmove", onTouchMove, { passive: true })
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("touchstart", onTouchStart)
      window.removeEventListener("touchmove", onTouchMove)
      window.removeEventListener("keydown", onKey)
    }
  }, [phase, enter])

  if (phase === "gone") return null

  const leaving = phase === "leaving"
  const ready = phase === "ready" || leaving

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-question"
      className={
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/85 px-6 text-center outline-none backdrop-blur-2xl " +
        "transition-[opacity,transform,filter] duration-[800ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none " +
        (leaving ? "pointer-events-none scale-[1.04] opacity-0 blur-sm" : "opacity-100")
      }
    >
      <TextType
        id="intro-question"
        as="h1"
        text={LINE}
        loop={false}
        initialDelay={INITIAL_DELAY}
        typingSpeed={TYPING_SPEED}
        typeEffect="blur"
        cursorStyle="bar"
        cursorColor="#2997ff"
        cursorGlide
        showCursor
        variableSpeed={undefined}
        onSentenceComplete={undefined}
        className="max-w-[14ch] text-[40px] font-light leading-[1.1] tracking-[-0.03em] text-foreground sm:max-w-none sm:text-[64px]"
      />

      <div
        className={
          "mt-12 flex flex-col items-center gap-4 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none " +
          (ready ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0")
        }
      >
        <SpecularButton
          size="lg"
          radius={999}
          tint="#2997ff"
          tintOpacity={0.08}
          blur={8}
          textColor="#f5f5f7"
          lineColor="#5ab4ff"
          baseColor="#1e3a8a"
          intensity={1.2}
          idleIntensity={0.45}
          shineSize={12}
          shineFade={38}
          thickness={1.4}
          glow={1.2}
          followMouse
          proximity={260}
          autoAnimate={false}
          onClick={enter}
          style={undefined}
          tabIndex={ready ? 0 : -1}
          aria-hidden={!ready}
          className="min-w-36"
        >
          Yes
        </SpecularButton>
        <p className="text-[13px] text-tertiary-label">or scroll to enter</p>
      </div>
    </div>
  )
}
