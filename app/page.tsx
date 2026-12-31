import Link from "next/link"
import { getProfile, getProjects } from "@/lib/content"
import ProjectFolder from "@/components/site/project-folder"
import FilmCard from "@/components/site/film-card"
import Footer from "@/components/site/footer"
import Intro from "@/components/site/intro"
import SideFolder from "@/components/site/side-folder"

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-[15px] font-medium tracking-tight text-blue">{children}</p>
}

function Headline({ text, highlight }: { text: string; highlight: string }) {
  const i = text.indexOf(highlight)
  if (i < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, i)}
      <span className="text-blue">{highlight}</span>
      {text.slice(i + highlight.length)}
    </>
  )
}

export default function Home() {
  const profile = getProfile()
  const projects = getProjects()

  return (
    <>
      <Intro />

      {/* ---------- Hero ---------- */}
      <section className="mx-auto flex min-h-svh max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-24">
        <h1 className="text-[56px] font-light leading-[1.02] tracking-[-0.035em] sm:text-[96px] lg:text-[120px]">
          {profile.name}
        </h1>
        <p className="mt-6 max-w-2xl text-[21px] leading-snug text-secondary-label sm:text-[26px]">
          <Headline text={profile.headline} highlight="concept to launch" />
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            href="#work"
            className="inline-flex h-11 items-center rounded-full bg-blue-fill px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#0077ed]"
          >
            See the work
          </Link>
          <a
            href={profile.cv}
            download
            className="inline-flex h-11 items-center rounded-full border border-white/20 px-6 text-[15px] font-medium text-foreground transition-colors hover:border-white/40 hover:bg-white/5"
          >
            Download CV
          </a>
        </div>

        <dl className="mt-16 grid max-w-3xl grid-cols-1 gap-8 border-t border-separator pt-8 sm:grid-cols-3">
          {profile.stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-[44px] font-light leading-none tracking-[-0.03em] text-foreground">{s.value}</dd>
              <dd className="mt-2 text-[14px] leading-snug text-secondary-label">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- Work ---------- */}
      <section id="work" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <Eyebrow>Selected work</Eyebrow>
        <h2 className="mt-4 text-[40px] font-light leading-[1.08] tracking-[-0.03em] sm:text-[60px]">
          {projects.map((p, i) => (
            <span key={p.slug}>
              <Link href={`/work/${p.slug}`} className="whitespace-nowrap text-foreground transition-colors hover:text-blue">
                {p.title}
              </Link>
              {i < projects.length - 1 ? <span className="text-tertiary-label" aria-hidden="true"> / </span> : null}
            </span>
          ))}
        </h2>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-secondary-label">
          Each folder holds a project. Hover to lean the glass, click to open it, then pick a file.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectFolder
              key={p.slug}
              index={i}
              project={{
                slug: p.slug,
                title: p.title,
                category: p.category,
                summary: p.summary,
                period: p.period,
                art: p.art,
                seed: p.seed,
                metrics: p.metrics,
                cover: p.cover,
                picks: p.picks,
                drive: p.drive,
              }}
            />
          ))}
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section id="projects" className="border-t border-separator bg-black/70">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <Eyebrow>Projects</Eyebrow>
          <h2 className="mt-4 text-[40px] font-light tracking-[-0.03em] sm:text-[56px]">What I&rsquo;ve worked on.</h2>
          <ul className="mt-12 divide-y divide-separator border-y border-separator">
            {profile.projects.map((p) => (
              <li key={p.title} className="py-8">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-[21px] tracking-tight text-foreground">{p.title}</h3>
                    <p className="mt-0.5 text-[14px] text-tertiary-label">
                      {p.type} · {p.owner}
                    </p>
                  </div>
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="-mt-1.5 inline-flex min-h-11 shrink-0 items-center text-[15px] text-blue hover:underline hover:underline-offset-4"
                    >
                      Visit
                      <span aria-hidden="true">&nbsp;↗</span>
                      <span className="sr-only"> {p.title} (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
                <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-secondary-label">{p.summary}</p>
                {p.films ? (
                  // On a phone the films run off the edge and scroll sideways.
                  <ul className="-mx-5 mt-8 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:max-w-3xl md:scroll-px-0 md:px-0">
                    {p.films.map((f) => (
                      <FilmCard key={f.video} film={f} />
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section id="about" className="border-t border-separator bg-black/70">
        <div className="mx-auto grid max-w-6xl gap-16 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Eyebrow>About</Eyebrow>
            <p className="mt-4 text-[26px] font-light leading-[1.35] tracking-[-0.015em] text-foreground sm:text-[34px]">
              {profile.body}
            </p>
          </div>
          <div className="space-y-12">
            {profile.skills.map((g) => (
              <div key={g.group}>
                <h3 className="text-[13px] text-tertiary-label">{g.group}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-separator bg-surface px-3.5 py-1.5 text-[14px] text-foreground"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="text-[13px] text-tertiary-label">Education</h3>
              <ul className="mt-3 divide-y divide-separator">
                {profile.education.map((e) => (
                  <li key={e.school} className="py-3">
                    <p className="text-[15px] text-foreground">{e.degree}</p>
                    <p className="mt-0.5 text-[14px] text-secondary-label">
                      {e.school} · {e.period} · {e.result}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section id="experience" className="border-t border-separator bg-black/70">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <Eyebrow>Experience</Eyebrow>
          <h2 className="mt-4 text-[40px] font-light tracking-[-0.03em] sm:text-[56px]">Where I&rsquo;ve worked.</h2>
          <ol className="mt-12 divide-y divide-separator border-y border-separator">
            {profile.experience.map((x) => (
              <li key={x.role + x.org} className="grid gap-3 py-8 md:grid-cols-[220px_1fr] md:gap-10">
                <p className="text-[14px] tabular-nums text-tertiary-label">{x.period}</p>
                <div>
                  <h3 className="text-[21px] tracking-tight text-foreground">
                    {x.role} <span className="text-secondary-label">· {x.org}</span>
                  </h3>
                  {x.mode ? <p className="mt-0.5 text-[14px] text-tertiary-label">{x.mode}</p> : null}
                  <ul className="mt-4 space-y-2">
                    {x.points.map((pt) => (
                      <li key={pt} className="max-w-3xl text-[16px] leading-relaxed text-secondary-label">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-20 grid gap-12 md:grid-cols-3">
            <div>
              <h3 className="text-[13px] text-tertiary-label">Achievements</h3>
              <ul className="mt-4 space-y-4">
                {profile.achievements.map((a) => (
                  <li key={a.event}>
                    <p className="text-[16px] text-foreground">{a.title}</p>
                    <p className="text-[14px] text-secondary-label">{a.event}</p>
                    {a.detail ? <p className="mt-1 text-[14px] leading-relaxed text-tertiary-label">{a.detail}</p> : null}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[13px] text-tertiary-label">Leadership</h3>
              <ul className="mt-4 space-y-4">
                {profile.leadership.map((l) => (
                  <li key={l.org}>
                    <p className="text-[16px] text-foreground">{l.role}</p>
                    <p className="text-[14px] text-secondary-label">
                      {l.org} · {l.period}
                    </p>
                    {l.detail ? <p className="mt-1 text-[14px] leading-relaxed text-tertiary-label">{l.detail}</p> : null}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[13px] text-tertiary-label">Certifications</h3>
              <ul className="mt-4 space-y-4">
                {profile.certifications.map((c) => (
                  <li key={c.title}>
                    <p className="text-[16px] text-foreground">{c.title}</p>
                    <p className="text-[14px] text-secondary-label">{c.issuer}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Got bored? ---------- */}
      {profile.sideProjects?.length ? (
        <section id="got-bored" className="border-t border-separator bg-black/70">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
            <Eyebrow>Got bored?</Eyebrow>
            <h2 className="mt-4 text-[40px] font-light leading-[1.08] tracking-[-0.03em] sm:text-[56px]">
              Things I made for fun.
            </h2>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-secondary-label">
              Side projects that started as &ldquo;what if&rdquo; and kept going.
            </p>
            <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
              {profile.sideProjects.map((p, i) => (
                <SideFolder key={p.title} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <Footer profile={profile} />
    </>
  )
}
