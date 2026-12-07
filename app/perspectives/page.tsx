import type { Metadata } from "next"
import PerspectivesClient from "./PerspectivesClient"

export const metadata: Metadata = {
  alternates: {
    canonical: "/perspectives",
  },
}

export default function PerspectivesPage() {
  return <PerspectivesClient />
}
