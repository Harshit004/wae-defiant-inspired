import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "À Propos | Six Hands, One Horizon — WAE",
  description:
    "Explore the WAE Brand Narrative: the Logic of Six, the Hexagonal Covenant, activist engineering, Make in India sovereignty, our collective, and our Code.",
  alternates: {
    canonical: "/a-propos",
  },
}

export default function AProposLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
