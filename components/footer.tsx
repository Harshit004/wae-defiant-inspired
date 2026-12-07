"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { toast } from "sonner"

export default function Footer() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const pathname = usePathname()

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsSubmitting(true)
    try {
      const response = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, pageLink: pathname }),
      })

      const data = await response.json()
      if (response.ok) {
        toast.success("Successfully subscribed to the newsletter!")
        setEmail("")
      } else {
        toast.error(data.message || "Failed to subscribe.")
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const socialLinks = (
    <>
      <Link href="https://in.linkedin.com/company/wae-limited" className="hover:opacity-80 transition-opacity" aria-label="WAE on LinkedIn">
        <Image
          src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/f944e769-4d53-4737-1415-e379403c6900/public"
          alt="WAE on LinkedIn"
          width={24}
          height={24}
          className="w-[20px] h-[20px] md:w-[24px] md:h-[24px] brightness-0 invert"
        />
      </Link>
      <Link href="https://www.instagram.com/wae.limited" className="hover:opacity-80 transition-opacity" aria-label="WAE on Instagram">
        <Image
          src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/1c0755e5-5c07-4e1c-31f7-066dde50cb00/public"
          alt="WAE on Instagram"
          width={24}
          height={24}
          className="w-[20px] h-[20px] md:w-[24px] md:h-[24px] brightness-0 invert"
        />
      </Link>
      <Link href="https://www.facebook.com/waeltd" className="hover:opacity-80 transition-opacity" aria-label="WAE on Facebook">
        <Image
          src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/3f100468-318f-4c5c-b006-b304966d4100/public"
          alt="WAE on Facebook"
          width={11.5}
          height={18.5}
          className="w-[10px] h-[18px] md:w-[11.5px] md:h-[18.5px] brightness-0 invert"
        />
      </Link>
      <Link href="https://www.x.com/WAE_LTD" className="hover:opacity-80 transition-opacity" aria-label="WAE on X (Twitter)">
        <Image
          src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/abb4c68a-3cf5-425e-f2d9-62cb73630100/public"
          alt="WAE on X (Twitter)"
          width={18}
          height={18}
          className="w-[16px] h-[16px] md:w-[18px] md:h-[18px] brightness-0 invert"
        />
      </Link>
      <Link href="https://www.youtube.com/@wae-limited" className="hover:opacity-80 transition-opacity" aria-label="WAE on YouTube">
        <Image
          src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/5e07270e-f6f2-466a-0a14-316b9a397000/public"
          alt="WAE on YouTube"
          width={20}
          height={16}
          className="w-[18px] h-[14px] md:w-[20px] md:h-[16px] brightness-0 invert"
        />
      </Link>
    </>
  )

  return (
    <footer
      className="text-white w-full m-0 p-0 border-t border-[#FFFFFF4D]"
      style={{ marginBottom: 0, background: "linear-gradient(146.25deg, #002C43 10.53%, #000000 50.39%)" }}
    >
      {/* Single unified responsive layout */}
      <div className="w-full px-[6.1vw] pt-[12vw] pb-[6vw] md:px-[7.5vw] md:pt-[66px] md:pb-[48px]">
        <div className="flex flex-col md:flex-row md:items-start w-full">
          {/* ── LEFT HALF: Logo + Coordinates + Social (desktop) ── */}
          <div className="w-full md:w-[50%] flex flex-row justify-between md:justify-start md:gap-6 items-start">
            {/* Logo */}
            <div className="w-[40%] md:w-auto flex-shrink-0">
              <Link href="/" passHref>
                <Image
                  src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/96af99a6-327c-4bd1-2407-662d05acc500/public"
                  alt="WAE Logo"
                  width={180}
                  height={65}
                  className="w-full md:w-[180px] h-auto"
                />
              </Link>
            </div>

            {/* Coordinates & Social */}
            <div className="w-[50%] md:w-auto flex flex-col justify-between md:min-h-[221px] md:ml-[7.5vw]">
              <div>
                <p className="font-[Inter_Tight] font-medium text-[3vw] md:text-[10px] md:uppercase text-white md:tracking-wider mb-2 md:mb-3">
                  Co-ordinates
                </p>
                <p className="font-[Inter_Tight] font-normal text-[2.5vw] md:text-[10px] text-white leading-relaxed mb-2 md:mb-[10px]">
                  H-18, H block, Sector 63, Noida, Uttar Pradesh, India, 201301
                </p>
                <p className="font-[Inter_Tight] font-normal text-[2.5vw] md:text-[10px] text-white">
                  <a href="tel:+911204069800" className="hover:underline transition-all">
                    +91 120 406 9800
                  </a>
                </p>
              </div>

              {/* Desktop Social Media Icons */}
              <div className="hidden md:flex gap-4 items-center mt-7">
                {socialLinks}
              </div>
            </div>
          </div>

          {/* ── RIGHT HALF: Newsletter + Navigation Columns ── */}
          <div className="w-full md:w-[50%] flex flex-col mt-8 md:mt-0">
            {/* Newsletter form */}
            <form
              onSubmit={handleSubscribe}
              className="flex flex-row w-full h-[45px] md:h-[54px] md:mb-12"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address to sign up for newsletter."
                className="flex-1 h-full outline-none bg-transparent border border-white px-[15px] md:px-[24px] font-[Manrope] font-normal text-[12px] md:text-[14px] text-white"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="h-full font-[Manrope] font-normal text-[14px] text-black bg-white border border-white border-l-0 px-[25px] md:px-[40px] whitespace-nowrap transition-colors duration-300 hover:md:bg-transparent hover:md:text-white cursor-pointer disabled:cursor-not-allowed"
                style={{ opacity: isSubmitting ? 0.7 : 1 }}
              >
                {isSubmitting ? "..." : "JOIN"}
              </button>
            </form>

            {/* Navigation link columns */}
            <div className="w-full relative mt-12 md:mt-0">
              <div className="grid grid-cols-4 md:grid-cols-[auto_auto_auto_auto] gap-2 md:gap-0 md:justify-between w-full">
                <p className="font-[Inter_Tight] font-semibold text-[2.2vw] md:text-[10px] uppercase text-white md:tracking-wider pb-2 md:pb-3 whitespace-nowrap">
                  INSIDE WAE
                </p>
                <p className="font-[Inter_Tight] font-semibold text-[2.2vw] md:text-[10px] uppercase text-white md:tracking-wider pb-2 md:pb-3 whitespace-nowrap">
                  RESPONSIBILITY
                </p>
                <p className="font-[Inter_Tight] font-semibold text-[2.2vw] md:text-[10px] uppercase text-white md:tracking-wider pb-2 md:pb-3 whitespace-nowrap">
                  ETCETERA
                </p>
                <p className="font-[Inter_Tight] font-semibold text-[2.2vw] md:text-[10px] uppercase text-white md:tracking-wider pb-2 md:pb-3 whitespace-nowrap">
                  POLICIES
                </p>

                {/* Single continuous horizontal rule */}
                <div className="col-span-4 w-full h-[1px] md:h-[0.67px] bg-[#FFFFFF4D] mb-4 md:mb-3" />

                {/* INSIDE WAE */}
                <ul className="space-y-3 md:space-y-2 font-[Inter_Tight] font-normal text-[2.5vw] md:text-[13px] text-white">
                  <li><Link href="/profile" className="hover:opacity-80 transition-opacity">Profile</Link></li>
                  <li><Link href="/portfolio" className="hover:opacity-80 transition-opacity">Portfolio</Link></li>
                  <li><Link href="/careers" className="hover:opacity-80 transition-opacity">Reimagine Work</Link></li>
                </ul>

                {/* RESPONSIBILITY */}
                <ul className="space-y-3 md:space-y-2 font-[Inter_Tight] font-normal text-[2.5vw] md:text-[13px] text-white">
                  <li><Link href="/sustainability" className="hover:opacity-80 transition-opacity">Sustainability</Link></li>
                  <li><Link href="/activism" className="hover:opacity-80 transition-opacity">Activism</Link></li>
                  <li><Link href="/compliance" className="hover:opacity-80 transition-opacity">Compliances</Link></li>
                </ul>

                {/* ETCETERA */}
                <ul className="space-y-3 md:space-y-2 font-[Inter_Tight] font-normal text-[2.5vw] md:text-[13px] text-white">
                  <li><Link href="/perspectives" className="hover:opacity-80 transition-opacity">Perspectives</Link></li>
                  <li><Link href="/news-and-updates" className="hover:opacity-80 transition-opacity">Mentioned</Link></li>
                  <li><Link href="/contact-us" className="hover:opacity-80 transition-opacity">Contact</Link></li>
                </ul>

                {/* POLICIES */}
                <ul className="space-y-3 md:space-y-2 font-[Inter_Tight] font-normal text-[2.5vw] md:text-[13px] text-white break-words pr-1 md:pr-0">
                  <li><Link href="/terms-of-use" className="hover:opacity-80 transition-opacity">Terms of Use</Link></li>
                  <li><Link href="/cookie-policy" className="hover:opacity-80 transition-opacity">Cookie Policy</Link></li>
                  <li><Link href="/data-privacy-policy" className="hover:opacity-80 transition-opacity">Data Privacy Policy</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Social Icons & Scroll to Top */}
        <div className="mt-12 flex md:hidden justify-between items-center w-full">
          <div className="flex gap-4 items-center">
            {socialLinks}
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="w-[41px] h-[40px] rounded-full border border-white/30 bg-[#0F0F0F]/20 flex items-center justify-center text-white cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5" />
              <path d="M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>

        {/* Mobile divider */}
        <div className="w-full h-[1px] bg-[#FFFFFF4D] mt-8 mb-6 md:hidden" />

        {/* Mobile Bottom Bar */}
        <div className="flex md:hidden justify-start items-center w-full">
          <div className="flex flex-wrap items-center gap-1 font-[Manrope] text-[3vw] text-white">
            <span>
              &copy; 2026 WAE. All Rights Reserved. &nbsp;|&nbsp;{" "}
              <Link href="/sitemap" className="hover:opacity-80 transition-opacity">Sitemap</Link> &nbsp;|&nbsp; FAQ
            </span>
          </div>
        </div>
      </div>

      {/* Desktop Full-screen-width copyright rule + text */}
      <div className="hidden md:block w-full h-[0.67px] bg-[#FFFFFF4D]" />

      <div
        style={{
          paddingLeft: "7.5vw",
          paddingRight: "7.5vw",
          paddingTop: "23px",
          paddingBottom: "55px",
        }}
        className="hidden md:flex justify-between items-center font-[Manrope] text-[10px] text-white"
      >
        <span>
          &copy; 2026 WAE. All Rights Reserved. &nbsp;|&nbsp;{" "}
          <Link href="/sitemap" className="hover:opacity-80 transition-opacity">Sitemap</Link> &nbsp;|&nbsp; FAQ
        </span>
      </div>
    </footer>
  )
}
