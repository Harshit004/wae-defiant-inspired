import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "WAE News | Company Updates & Announcements | WAE India",
  description: "Catch up on company news, milestones and announcements from WAE, including updates on water technology, partnerships and sustainability work. Learn more.",
  keywords: "Sustainability, Innovation",
  alternates: {
    canonical: "/news-and-updates",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Content>{children}</Content>
}

function Content({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
