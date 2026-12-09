import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

// The link preview shown when the site is shared (WhatsApp, LinkedIn, Facebook, X…).
export const alt = "Portfolio of Farhan Ahmed"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const light = await readFile(join(process.cwd(), "assets/fonts/Inter-Light.ttf"))
const regular = await readFile(join(process.cwd(), "assets/fonts/Inter-Regular.ttf"))

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background: "#000000",
          backgroundImage:
            "radial-gradient(ellipse 90% 38% at 50% 42%, rgba(29,78,216,0.55) 0%, rgba(30,58,138,0.25) 45%, rgba(0,0,0,0) 75%)",
          color: "#f5f5f7",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 400, color: "#2997ff" }}>
          Creative Visualizer · Dhaka, Bangladesh
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 54, fontWeight: 300, color: "#a1a1a6", letterSpacing: "-0.02em" }}>
            Portfolio of
          </div>
          <div style={{ display: "flex", fontSize: 128, fontWeight: 300, lineHeight: 1.02, letterSpacing: "-0.04em" }}>
            Farhan Ahmed
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, fontWeight: 400, color: "#86868b" }}>farhan-ahmed.vercel.app</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: light, style: "normal", weight: 300 },
        { name: "Inter", data: regular, style: "normal", weight: 400 },
      ],
    },
  )
}
