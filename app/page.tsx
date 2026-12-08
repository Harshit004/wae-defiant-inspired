import type { Metadata } from "next"
import HomeClient from "./HomeClient"
import { BLOGS } from "@/data/blogs"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

const initialHomepageBlogs = Object.values(BLOGS)
  .filter((b) => b.featuredOnHomepage === true && b.status === "Live")
  .slice(0, 3)
  .map((b) => ({
    id: b.id,
    title: b.title,
    description: b.description,
    heroImage: b.heroImage,
    category: b.category,
    readTime: b.readTime,
  }))

export default function HomePage() {
  return <HomeClient initialBlogs={initialHomepageBlogs} />
}
