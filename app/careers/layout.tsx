import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Careers at WAE | Work on Water & Sustainability | WAE India",
  description: "Build your career at WAE. Explore opportunities to work with teams shaping water technology, product design and more sustainable hydration. Learn more.",
  keywords: "Sustainability & Purpose, Innovatio",
  alternates: {
    canonical: "/careers",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Content>{children}</Content>
}

function Content({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
