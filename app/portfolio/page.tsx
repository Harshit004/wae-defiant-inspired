import type { Metadata } from "next"
import PortfolioClient from "./PortfolioClient"

export const metadata: Metadata = {
  title: "Drinking Water Systems & Commercial Solutions | WAE",
  description: "Browse the WAE portfolio, from commercial RO water stations and office dispensers to drinking fountains, smart taps and glass bottling plants. Learn more.",
  keywords: "Water Reuse Solutions, Plastic Free Hydration,",
  alternates: {
    canonical: "/portfolio",
  },
}

export default function PortfolioPage() {
  return <PortfolioClient />
}