import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Contact WAE | Water Solutions & Product Enquiries | WAE",
  description: "Have a question about drinking water stations, dispensers, faucets or glass bottling systems? Contact WAE to discuss your requirements. Find out more.",
  alternates: {
    canonical: "/contact-us",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
