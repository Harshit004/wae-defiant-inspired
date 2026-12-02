import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Website Sitemap | WAE | Products & Solutions | WAE",
  description: "Find the main sections of the WAE website, including company information, water solutions, insights, careers and policies. For modern workplaces Learn more.",
  alternates: {
    canonical: "/sitemap",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
