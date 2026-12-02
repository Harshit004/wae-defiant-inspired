import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "About WAE | Water Innovation, Design & Sustainability",
  description: "Get to know WAE: the people, purpose and engineering approach behind its drinking water systems and more responsible ways to hydrate. Explore the range.",
  keywords: "Zero to landfill, Scope 3 Impact, Our Green is Blue",
  alternates: {
    canonical: "/profile",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Content>{children}</Content>
}

function Content({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
