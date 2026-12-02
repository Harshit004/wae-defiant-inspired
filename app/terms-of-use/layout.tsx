import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Terms of Use | WAE | Information & Resources | WAE",
  description: "Review the terms of use for the WAE website, including access, permitted use, intellectual property and user responsibilities. In practice Learn more.",
  alternates: {
    canonical: "/terms-of-use",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
