import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Join WAE | Open Roles & Career Opportunities | WAE India",
  description: "Explore career openings at WAE and learn how to apply. Find a role where you can contribute to water innovation and meaningful work. Explore the range.",
  keywords: "Sustainability, Innovation and impact",
  alternates: {
    canonical: "/join-wae",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Content>{children}</Content>
}

function Content({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
