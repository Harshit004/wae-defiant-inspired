import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Cookie Policy | WAE | Information & Resources | WAE",
  description: "Find out how cookies support the WAE website, what information they may collect and the choices available to visitors. Read the cookie policy for more details.",
  alternates: {
    canonical: "/cookie-policy",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
