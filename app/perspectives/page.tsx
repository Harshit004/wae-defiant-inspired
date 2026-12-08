import type { Metadata } from "next"
import PerspectivesClient from "./PerspectivesClient"
import { BLOGS, WRITERS } from "@/data/blogs"

export const metadata: Metadata = {
  alternates: {
    canonical: "/perspectives",
  },
}

const initialBlogPosts = Object.values(BLOGS)
  .filter((b) => b.status === "Live")
  .map((b) => ({
    id: b.id,
    title: b.title,
    description: b.description,
    heroImage: b.heroImage,
    category: b.category,
  }))

const initialWriters = Object.values(WRITERS).map((w) => ({
  name: w.name,
  role: w.role,
  bio: w.bio,
  image: w.image,
  link: w.link,
}))

export default function PerspectivesPage() {
  return <PerspectivesClient blogPosts={initialBlogPosts} writers={initialWriters} />
}
