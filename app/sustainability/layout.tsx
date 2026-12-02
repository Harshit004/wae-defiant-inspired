import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Water Sustainability & Responsible Hydration | WAE",
  description: "See how WAE approaches water stewardship, reusable systems and lower-plastic hydration through product design and practical solutions for businesses. Learn how.",
  keywords: "Sustainable water solution, ESG leadership",
  alternates: {
    canonical: "/sustainability",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Content>{children}</Content>
}

function Content({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
