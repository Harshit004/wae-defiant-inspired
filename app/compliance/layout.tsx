import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Compliance & Certifications | WAE | WAE Water Solutions",
  description: "Find information about WAE’s compliance approach and relevant documentation for its operations and products. Compare practical options for your site and team.",
  alternates: {
    canonical: "/compliance",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
