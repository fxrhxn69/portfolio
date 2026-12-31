import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

const CONTENT = path.join(process.cwd(), "content")

/** HTML comments in content files are notes for the editor, never shown on the site. */
const stripComments = (s: string) => s.replace(/<!--[\s\S]*?-->/g, "").trim()

export type Metric = { value: string; label: string }

/** One piece of work: an image in public/work/<slug>/, with its pixel size. */
export type Shot = { src: string; w: number; h: number }

/** Built from public/work/<slug>/ — regenerate when images are added or removed. */
const GALLERY: Record<string, Shot[]> = JSON.parse(
  fs.readFileSync(path.join(CONTENT, "gallery.json"), "utf8"),
)

export type Project = {
  slug: string
  title: string
  order: number
  category: string
  role: string
  org: string
  period: string
  summary: string
  art: string
  seed: number
  metrics: Metric[]
  /** Image for the folder's back panel. Without it, generated art is used. */
  cover?: string
  /** Two images shown on the sheets inside the folder. */
  picks?: string[]
  /** This project's own folder in Google Drive. */
  drive?: string
  gallery: Shot[]
  body: string
}

export type Profile = {
  name: string
  role: string
  location: string
  headline: string
  email: string
  linkedin: string
  publications: string
  cv: string
  stats: Metric[]
  skills: { group: string; items: string[] }[]
  education: { school: string; degree: string; period: string; result: string }[]
  experience: { role: string; org: string; mode?: string; period: string; points: string[] }[]
  leadership: { role: string; org: string; period: string; detail?: string }[]
  achievements: { title: string; event: string; detail?: string }[]
  certifications: { title: string; issuer: string }[]
  projects: ListedProject[]
  sideProjects: SideProject[]
  body: string
}

/** One line of the "Projects" list, worded like the CV. The case studies in content/projects/ are separate. */
export type ListedProject = {
  title: string
  type: string
  owner: string
  summary: string
  url?: string
  films?: Film[]
}

/** A finished film, shown inside its project. Files live in public/work/blender/. */
export type Film = {
  title: string
  client: string
  length: string
  video: string
  poster: string
  width: number
  height: number
}

/** Things made for fun, shown under "Got bored?". They link out instead of to a case study. */
export type SideProject = {
  title: string
  category: string
  summary: string
  url: string
  cta: string
  cover?: string
  sheet?: string
  art: string
  seed: number
}

export function getProfile(): Profile {
  const { data, content } = matter(fs.readFileSync(path.join(CONTENT, "profile.md"), "utf8"))
  return { ...(data as Omit<Profile, "body">), body: stripComments(content) }
}

export function getProjects(): Project[] {
  const dir = path.join(CONTENT, "projects")
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"))
      const slug = f.replace(/\.md$/, "")
      return {
        slug,
        ...(data as Omit<Project, "slug" | "body" | "gallery">),
        gallery: GALLERY[slug] ?? [],
        body: stripComments(content),
      }
    })
    .sort((a, b) => a.order - b.order)
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug)
}
