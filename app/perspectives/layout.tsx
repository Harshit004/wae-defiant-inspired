import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: {
    default: "Insights & Articles | WAE | Sustainable Water by WAE",
    template: "%s",
  },
  description: "Read ideas and analysis from WAE on water conservation, climate policy, sustainable industry and the technologies shaping water management. Learn more.",
  keywords: "Climate, Water, Sustainability, Future of our planet",
  alternates: {
    canonical: "/perspectives",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Content>{children}</Content>
}

function Content({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
