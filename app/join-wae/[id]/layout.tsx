import type { Metadata } from "next"
import type React from "react"
import { JOBS } from "@/data/jobs"

const JOB_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  "purchase-manager": {
    title: "Purchase Manager Job at WAE | Apply | WAE Water Solutions",
    description: "Learn about WAE’s Purchase Manager opportunity, review the position details and find out how to apply for the role. Find out how the approach works in practice.",
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const override = JOB_SEO_OVERRIDES[id]
  const job = JOBS[id]

  const title = override?.title || (job ? `${job.title} | Careers at WAE` : "Career Opportunity | WAE")
  const description = override?.description || job?.shortDescription || "Explore career opportunities at WAE."
  const canonicalUrl = `https://www.waecorp.com/join-wae/${id}`

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  }
}

export default function JobDetailLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
