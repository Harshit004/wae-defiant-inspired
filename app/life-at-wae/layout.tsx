import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Life at WAE | Teams, Culture & Careers | WAE India",
  description: "See what working at WAE looks like, from the people and culture to the ideas that shape its water solutions and sustainability mission. Find out more.",
  alternates: {
    canonical: "/life-at-wae",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
