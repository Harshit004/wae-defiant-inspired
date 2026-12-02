import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Data Privacy Policy | WAE | Sustainable Water by WAE",
  description: "Understand how WAE handles personal information and the privacy practices that apply when you use its website. Compare practical options for your site and team.",
  alternates: {
    canonical: "/data-privacy-policy",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
