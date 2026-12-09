import type { Metadata, Viewport } from "next"
import { inter } from "@/lib/fonts"
import "./globals.css"
import Nav from "@/components/site/nav"
import SiteBackground from "@/components/site/site-background"


export const metadata: Metadata = {
  title: {
    default: "Farhan Ahmed — Creative Visualizer",
    template: "%s · Farhan Ahmed",
  },
  description:
    "Marketing undergraduate and creative visualizer in Dhaka. Brand identity, editorial graphics, visual communication and strategy.",
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-blue-fill focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SiteBackground />
        <Nav />
        <main id="main" className="relative">
          {children}
        </main>
      </body>
    </html>
  )
}
