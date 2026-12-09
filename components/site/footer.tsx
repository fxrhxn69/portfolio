import type { Profile } from "@/lib/content"

export default function Footer({ profile }: { profile: Profile }) {
  return (
    <footer id="contact" className="border-t border-separator bg-black/80">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <p className="text-[15px] font-medium tracking-tight text-blue">Contact</p>
        <h2 className="mt-4 max-w-3xl text-[40px] font-light leading-[1.08] tracking-[-0.03em] sm:text-[64px]">
          Have a story that needs to be seen?
        </h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block break-all text-[21px] text-blue hover:underline hover:underline-offset-4 sm:text-[28px]"
        >
          {profile.email}
        </a>
        <p className="mt-20 text-[13px] text-tertiary-label">
          © 2026 {profile.name} · {profile.location}
        </p>
      </div>
    </footer>
  )
}
