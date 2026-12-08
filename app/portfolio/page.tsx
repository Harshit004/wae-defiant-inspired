import type { Metadata } from "next"
import PortfolioClient, { type CategorySummaryItem } from "./PortfolioClient"
import { CATEGORIES } from "@/data/products"

export const metadata: Metadata = {
  title: "Drinking Water Systems & Commercial Solutions | WAE",
  description: "Browse the WAE portfolio, from commercial RO water stations and office dispensers to drinking fountains, smart taps and glass bottling plants. Learn more.",
  keywords: "Water Reuse Solutions, Plastic Free Hydration,",
  alternates: {
    canonical: "/portfolio",
  },
}

const categoriesSummary: Record<string, CategorySummaryItem> = Object.fromEntries(
  Object.entries(CATEGORIES).map(([id, cat]) => [
    id,
    {
      title: cat.title,
      description: cat.description,
      imageUrl: cat.imageUrl,
    },
  ])
)

export default function PortfolioPage() {
  return <PortfolioClient categoriesSummary={categoriesSummary} />
}
