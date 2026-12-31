import Link from "next/link"

const LINKS = [
  { href: "/#work", label: "Work" },
  // Five links do not fit beside the name on a phone.
  { href: "/#projects", label: "Projects", wide: true },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
]

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-separator bg-black/60 backdrop-blur-xl backdrop-saturate-150">
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="shrink-0 whitespace-nowrap text-[15px] font-medium tracking-tight text-foreground">
          Farhan Ahmed
        </Link>
        <ul className="flex items-center sm:gap-2">
          {LINKS.map((l) => (
            <li key={l.href} className={l.wide ? "hidden sm:block" : undefined}>
              <Link
                href={l.href}
                className="inline-flex min-h-11 items-center rounded-full px-1.5 text-[13px] text-secondary-label transition-colors hover:text-foreground sm:px-3 sm:text-[14px]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
