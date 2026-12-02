import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Drinking Water Systems & Commercial Solutions | WAE",
  description: "Browse the WAE portfolio, from commercial RO water stations and office dispensers to drinking fountains, smart taps and glass bottling plants. Learn more.",
  keywords: "Water Reuse Solutions, Plastic Free Hydration,",
  alternates: {
    canonical: "/portfolio",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Content>{children}</Content>
}

function Content({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
