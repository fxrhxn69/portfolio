import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import { getProfile, getProject, getProjects } from "@/lib/content"
import Footer from "@/components/site/footer"
import ProjectDrift from "@/components/site/project-drift"

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = getProject(slug)
  return p ? { title: p.title, description: p.summary } : {}
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const all = getProjects()
  const i = all.findIndex((p) => p.slug === slug)
  const next = all[(i + 1) % all.length]
  const profile = getProfile()

  return (
    <>
      <article className="bg-black/75">
        <div className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
          <Link
            href="/#work"
            className="inline-flex min-h-11 items-center text-[15px] text-blue hover:underline hover:underline-offset-4"
          >
            <span aria-hidden="true">‹&nbsp;</span>All work
          </Link>

          <p className="mt-8 text-[15px] font-medium tracking-tight text-blue">{project.category}</p>
          <h1 className="mt-3 text-[48px] font-light leading-[1.04] tracking-[-0.035em] sm:text-[80px]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-[21px] leading-snug text-secondary-label sm:text-[24px]">
            {project.summary}
          </p>

          <dl className="mt-10 grid gap-6 border-y border-separator py-6 text-[14px] sm:grid-cols-3">
            <div>
              <dt className="text-tertiary-label">Role</dt>
              <dd className="mt-1 text-foreground">{project.role}</dd>
            </div>
            <div>
              <dt className="text-tertiary-label">Organization</dt>
              <dd className="mt-1 text-foreground">{project.org}</dd>
            </div>
            <div>
              <dt className="text-tertiary-label">Timeline</dt>
              <dd className="mt-1 text-foreground">{project.period}</dd>
            </div>
          </dl>

          <dl className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="text-[40px] font-light leading-none tracking-[-0.03em] text-blue">{m.value}</dd>
                <dd className="mt-3 text-[14px] text-secondary-label">{m.label}</dd>
              </div>
            ))}
          </dl>

          <div className="prose-case mt-8">
            <ReactMarkdown>{project.body}</ReactMarkdown>
          </div>

          {project.gallery.length ? (
            <section aria-labelledby="work-heading" className="mt-16">
              <h2 id="work-heading" className="text-[24px] tracking-[-0.015em] text-foreground">
                The work
              </h2>
              {/* Full-bleed drifting preview, breaking out of the text column. */}
              <div className="relative left-1/2 mt-6 w-screen -translate-x-1/2">
                <ProjectDrift title={project.title} shots={project.gallery} />
              </div>
              <ul className="mt-10 grid grid-cols-2 items-start gap-4 sm:grid-cols-3">
                {project.gallery.map((shot, i) => (
                  <li
                    key={shot.src}
                    className="overflow-hidden rounded-xl border border-separator bg-surface"
                  >
                    {/* Static WebP already sized for the web; next/image adds nothing here. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.src}
                      width={shot.w}
                      height={shot.h}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      alt={`${project.title}, piece ${i + 1} of ${project.gallery.length}`}
                      className="block h-auto w-full select-none"
                    />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="mt-20 border-t border-separator pt-10">
            <p className="text-[13px] text-tertiary-label">Next project</p>
            <Link
              href={`/work/${next.slug}`}
              className="mt-2 inline-block text-[34px] font-light tracking-[-0.025em] text-foreground transition-colors hover:text-blue sm:text-[44px]"
            >
              {next.title} <span aria-hidden="true">›</span>
            </Link>
          </div>
        </div>
      </article>
      <Footer profile={profile} />
    </>
  )
}
