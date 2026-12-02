import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "WAE Memberships & Industry Associations | WAE India",
  description: "Learn about the industry associations and memberships connected with WAE and its work in water innovation and sustainability. For businesses Learn more.",
  alternates: {
    canonical: "/memberships",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
