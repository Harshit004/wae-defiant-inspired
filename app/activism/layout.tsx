import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "The Activist Co. | Water & Sustainability at WAE | WAE India",
  description: "Discover WAE’s perspectives and initiatives around water conservation, sustainable consumption and the future of responsible hydration. Find out more.",
  keywords: "Blue Innovation, Our green is blue, Stewardship",
  alternates: {
    canonical: "/activism",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Content>{children}</Content>
}

function Content({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
