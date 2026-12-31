"use client"

import * as React from "react"
import { Pause, Play, Volume2, VolumeX } from "lucide-react"
import type { Film } from "@/lib/content"

/** Only one film may be heard at a time: whichever is turned on tells the others. */
const SOUND_EVENT = "film-sound"

function Control({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/70"
    >
      {children}
    </button>
  )
}

/** Smallest height of a film in the strip. Below this the strip scrolls sideways instead of shrinking. */
const MIN_HEIGHT = 340

/**
 * A film that plays silently while it is on screen and stops when it leaves.
 * Nothing is downloaded before that. Visitors who ask for less motion or less
 * data get the poster and press play themselves.
 */
export default function FilmCard({ film }: { film: Film }) {
  const ref = React.useRef<HTMLVideoElement>(null)
  const stopped = React.useRef(false) // paused by the visitor, so scrolling must not restart it
  const [playing, setPlaying] = React.useState(false)
  const [muted, setMuted] = React.useState(true)

  React.useEffect(() => {
    const video = ref.current
    if (!video) return
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    stopped.current = Boolean(saveData) || window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause()
        else if (!stopped.current) video.play().catch(() => {})
      },
      { threshold: 0.4 },
    )
    io.observe(video)

    const onSound = (e: Event) => {
      if ((e as CustomEvent<HTMLVideoElement>).detail !== video) video.muted = true
    }
    window.addEventListener(SOUND_EVENT, onSound)
    return () => {
      io.disconnect()
      window.removeEventListener(SOUND_EVENT, onSound)
    }
  }, [])

  // Next keeps the page alive, only hidden, when a visitor opens a case study. A hidden video would go on playing.
  React.useLayoutEffect(() => {
    const video = ref.current
    return () => video?.pause()
  }, [])

  const togglePlay = () => {
    const video = ref.current
    if (!video) return
    stopped.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  const toggleSound = () => {
    const video = ref.current
    if (!video) return
    video.muted = !video.muted
    if (video.muted) return
    window.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: video }))
    video.currentTime = 0 // the music is cut to the picture, so start both together
    stopped.current = false
    video.play().catch(() => {})
  }

  // Each film takes a share of the row that matches its shape, so all of them end up the same height.
  const ratio = film.width / film.height

  return (
    <li className="snap-start" style={{ flex: `${ratio} 0 0%`, minWidth: Math.floor(ratio * MIN_HEIGHT) }}>
      <div
        className="relative overflow-hidden rounded-2xl border border-separator bg-surface"
        style={{ aspectRatio: `${film.width} / ${film.height}` }}
      >
        <video
          ref={ref}
          src={film.video}
          poster={film.poster}
          width={film.width}
          height={film.height}
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${film.title}, a ${film.length} film for ${film.client}`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute bottom-3 right-3 flex gap-2">
          <Control label={`${playing ? "Pause" : "Play"} ${film.title}`} onClick={togglePlay}>
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </Control>
          <Control label={`${muted ? "Turn on" : "Turn off"} sound for ${film.title}`} onClick={toggleSound}>
            {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          </Control>
        </div>
      </div>
      <h4 className="mt-4 text-[16px] tracking-tight text-foreground">{film.title}</h4>
      <p className="mt-0.5 text-[14px] text-tertiary-label">
        {film.client} · {film.length}
      </p>
    </li>
  )
}
