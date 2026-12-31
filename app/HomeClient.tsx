"use client"

import type { FC } from "react"
import React, { useEffect, useState, useRef, useCallback } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import { motion, AnimatePresence, animate, useInView } from "framer-motion"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import LightweightRipple from "@/components/LightweightRipple"
import ContactSectionDark from "@/components/contact-section-dark"
import images from "@/data/images.json"

const StatusQuoPopup = dynamic(() => import("@/components/StatusQuoPopup"), { ssr: false })
const NEW_YEAR_GLASSES_URL = images["hero/new-year-glasses.png"]

export interface HomepageBlogItem {
  id: string
  title: string
  description: string
  heroImage: string
  category: string
  readTime: string
}

// ── DATA & CONSTANTS ──

// Responsive container class matching Header, Sustainability, Perspectives, Mentioned & Footer
const containerClass = "w-full px-[6.1vw] md:px-[7.5vw]"



// Animated Counter
const Counter: FC<{
  value: number
  suffix?: string
  trigger?: boolean
  className?: string
  style?: React.CSSProperties
}> = ({ value, suffix = "", trigger = true, className, style }) => {
  const [count, setCount] = useState(value)
  const hasAnimated = useRef(false)
  const nodeRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!trigger || hasAnimated.current) return
    hasAnimated.current = true
    const controls = animate(0, value, {
      duration: 2,
      onUpdate(v) {
        setCount(v)
      },
    })
    return () => controls.stop()
  }, [value, trigger])

  return (
    <h3
      ref={nodeRef}
      className={className}
      style={{
        fontFamily: "'Manrope', sans-serif",
        fontWeight: 700,
        fontSize: "clamp(28px, 2.78vw, 44px)",
        lineHeight: "150%",
        color: "#FFFFFF",
        textTransform: "uppercase",
        ...style,
      }}
    >
      {count.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      {suffix}
    </h3>
  )
}

// Reusable Hover Button
interface HoverButtonProps {
  children: (hovered: boolean) => React.ReactNode
  href?: string
  theme?: "light" | "dark" | "transparent-white" | "transparent-white-black-hover"
  disabled?: boolean
  onClick?: () => void
  mobileCompact?: boolean
}

const HoverButton: FC<HoverButtonProps> = ({ children, href, theme = "light", disabled = false, onClick, mobileCompact = false }) => {
  const [hovered, setHovered] = useState<boolean>(false)

  const isHovered = !disabled && hovered

  const buttonContent = (
    <button
      type="button"
      disabled={disabled}
      onClick={!disabled ? onClick : undefined}
      onMouseEnter={() => {
        if (!disabled) setHovered(true)
      }}
      onMouseLeave={() => setHovered(false)}
      className={
        mobileCompact
          ? "w-fit h-[32px] px-[8px] py-[6px] gap-[8px] text-[12px] md:h-auto md:px-[16px] md:py-[10.5px] md:gap-[0.55vw] md:text-[10px]"
          : "w-fit "
      }
      style={{
        transition: "background-color 0.65s ease, color 0.65s ease, border-color 0.65s ease",
        pointerEvents: disabled ? "none" : "auto",
        display: "inline-flex",
        alignItems: "center",
        ...(mobileCompact
          ? {}
          : {
            gap: "0.55vw",
            padding: "10.5px 16px",
            fontSize: "10px",
          }),
        fontFamily: "'Manrope', sans-serif",
        fontWeight: 500,
        lineHeight: "100%",
        textTransform: "none",
        backgroundColor:
          theme === "transparent-white"
            ? isHovered
              ? "#fff"
              : "transparent"
            : theme === "transparent-white-black-hover"
              ? isHovered
                ? "#fff"
                : "transparent"
              : theme === "dark"
                ? "#000"
                : isHovered
                  ? "#000"
                  : "#fff",
        border:
          theme === "transparent-white" || theme === "transparent-white-black-hover"
            ? "1px solid #fff"
            : theme === "dark"
              ? "1px solid #fff"
              : "1px solid #000",
        cursor: disabled ? "default" : "pointer",
        color:
          theme === "transparent-white"
            ? isHovered
              ? "#004063"
              : "#fff"
            : theme === "transparent-white-black-hover"
              ? isHovered
                ? "#000"
                : "#fff"
              : theme === "dark"
                ? "#fff"
                : isHovered
                  ? "#fff"
                  : "#000",
      }}
    >
      {children(isHovered)}
    </button>
  )

  return href && !disabled ? (
    href.startsWith("#") ? (
      <a href={href} className="contents" style={{ textDecoration: "none", color: "inherit" }}>
        {buttonContent}
      </a>
    ) : (
      <Link href={href} className="contents">
        {buttonContent}
      </Link>
    )
  ) : (
    buttonContent
  )
}

// ── PILLARS ──

const pillars = [
  {
    title: "Purpose",
    subtitle: "Being Sustainable",
    desc1:
      "The underlying natural order of the universe – circular continuity of the natural world. Undifferentiated, endlessly self-replenishing, immensely powerful and impassively generous.",
    desc2:
      "WAE's mission is to lead the industry by 2030 offering science and technology driven water purification and reuse solutions.",
    href: "/profile",
  },
  {
    title: "Philosophy",
    subtitle: "Our Green Is Blue",
    desc1:
      "It is where sustainability takes its truest form, not in what is made, but in how it lives on.",
    desc2:
      "At WAE, we do not just treat water but architect a scientific reality where consumption and conservation coexist effortlessly.",
    href: "/sustainability",
  },
  {
    title: "Principle",
    subtitle: "People First",
    desc1:
      "People are the natural rhythm of WAE — endlessly evolving, quietly powerful, shaping the future with every idea they breathe into life.",
    desc2:
      "In their curiosity and courage, the company finds its true flow, turning purpose into action and innovation into enduring impact.",
    href: "/careers",
  },
]

// ── PRODUCTS (FIGMA NODE 12767:11081) ──

const figmaProducts: {
  id: string
  category: string
  name: string
  image: string
  href?: string
}[] = [
    {
      id: "trublu",
      category: "Trublu",
      name: "Dispensing Systems",
      image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/d9ba7459-c0b3-424d-0c4f-b12d37d5c100/public",
      href: "/portfolio/trublu",
    },
    {
      id: "watermatic",
      category: "WATERMATIC",
      name: "Drinking Water Faucets",
      image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/60176850-616f-4513-5dbd-5ac86cdba700/public",
      href: "/portfolio/watermatic",
    },
    {
      id: "bluwae",
      category: "Bluwae",
      name: "Hydration Systems",
      image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/e0013d1e-0cbd-4240-83da-18bf2be5f000/public",
      href: "/portfolio/bluwae",
    },
    {
      id: "zvr",
      category: "ZVR",
      name: "Public Utility Systems",
      image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/85ecf834-217b-43e6-75c2-f033f51c0400/public",
      href: "/portfolio/zvr",
    },
    {
      id: "aquasmith",
      category: "Aquasmith",
      name: "Air to Water Generators",
      image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/d49ede83-b14b-4f8c-e262-425f448c9300/public",
      href: "/portfolio/aquasmith-water-from-air",
    },
    {
      id: "quantm",
      category: "Quantm",
      name: "Glass Bottling Plants",
      image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/1368114f-0b3a-4b4b-2710-fde8a4589d00/public",
      href: "/portfolio/glass-bottling",
    },
    {
      id: "hydroscience",
      category: "Hydroscience",
      name: "Filters & Membrane",
      image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/d47bf3df-56c9-411e-e4b7-214851959800/public",
    },
  ]

// ── SOLUTIONS (FIGMA NODE 12768:11338 / 12907:14247, 14279, 14289, 14300) ──

const figmaSolutions = [
  {
    id: "wastewater",
    number: "01",
    title: "Wastewater,\nRecovery & Reuse",
    image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/6f91994f-b6e0-407b-aaf1-e3422dc24200/public",
    href: "/portfolio",
  },
  {
    id: "water-treatment",
    number: "02",
    title: "Water Treatment\n& Process Water",
    image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/877650be-928c-43ff-5af8-977d6aaee300/public",
    href: "/portfolio",
  },
  {
    id: "membrane-separation",
    number: "03",
    title: "Membrane\n& Separation Technologies",
    image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/c1761c2d-ca0f-4a46-462d-00698f5d8600/public",
    href: "/portfolio",
  },
  {
    id: "heat-pump",
    number: "04",
    title: "Heat-Pump\nWater Heating Systems",
    image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/40f1cdd0-cbdf-4083-75d9-bc3f87707b00/public",
    href: "/portfolio",
  },
  {
    id: "turnkey-glass-bottling",
    number: "05",
    title: "Turnkey Glass Bottling Plants\nFor Hospitality - Primus",
    image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/29686ef0-73c1-4976-b923-3bd58d11d800/public",
    href: "/portfolio",
  },
]

// ── SECTORS WE SERVE (FIGMA NODE 12854:13637) ──

interface FigmaSectorItem {
  id: string
  title: string
  description: string
  icon: string
  isEmpty?: boolean
}

const figmaSectors: FigmaSectorItem[] = [
  {
    id: "workplaces",
    title: "Workplaces",
    description: "Safe everyday hydration for Modern work places",
    icon: "/icons/sectors/workplaces.svg",
  },
  {
    id: "horeca",
    title: "HoReCa",
    description: "Safe and conditioned water for hydration and luxury",
    icon: "/icons/sectors/horeca.svg",
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    description: "Potable , conditioned utility  and process water",
    icon: "/icons/sectors/manufacturing.svg",
  },
  {
    id: "health",
    title: "Health & Wellness",
    description: "Potable and ultra pure water for laboratory & specialised procedures",
    icon: "/icons/sectors/health.svg",
  },
  {
    id: "education",
    title: "Education & Institutions",
    description: "Potable water for campus hydration and ultrapure for laboratories.",
    icon: "/icons/sectors/education.svg",
  },
  {
    id: "aviation",
    title: "Aviation & Urban Mobility",
    description: "WAE integrates water treatment, membrane ",
    icon: "/icons/sectors/aviation.svg",
  },
  {
    id: "utilities",
    title: "Public Utilities & Infra",
    description: "Safe drinking water  public hydration and conditioned water for utilities",
    icon: "/icons/sectors/utilities.svg",
  },
]

// ── THE COMPANY WE KEEP (FOOTPRINT PARTNERS) ──

const sectorsRow1 = [
  {
    name: "Corporate",
    icon: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/3377d5c7-cc8b-48da-02a8-047ba09d6a00/public",
  },
  {
    name: "Hospitality",
    icon: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/d64e3fde-83e0-43e0-e0d9-625eb4b6bf00/public",
  },
  {
    name: "Education",
    icon: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/4efa005e-5156-4427-6893-5a8b27cde800/public",
  },
]

const sectorsRow2 = [
  {
    name: "Healthcare",
    icon: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/a4022f96-a986-4a49-f5ff-bf6d785f8900/public",
  },
  {
    name: "BFSI",
    icon: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/836e8835-2b94-45d4-fcdd-8c760d8b6300/public",
  },
  {
    name: "Consultancy",
    icon: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/5226aae0-7c1e-4141-35c7-6adf421a4a00/public",
  },
]

// ── HERO CAROUSEL SLIDES ──
interface HeroBannerSlide {
  id: number
  isFirst?: boolean
  image?: string
  headline?: string
  subhead?: string
  highlight?: string
  bodyCopy?: string
  legendImage?: string
  footnote?: {
    lines: string[]
    hashtag?: string
  }
  definition?: {
    word: string
    phonetic: string
    meaning: string
  }
}

const HERO_SLIDES: HeroBannerSlide[] = [
  {
    id: 1,
    isFirst: true,
  },
  {
    id: 4,
    image: "/hero/hero-slide-4.webp",
    headline: "Blugrids",
    subhead: "One intelligent Platform -\nInfinite water Intelligence",
  },
  {
    id: 2,
    image: "/hero/hero-slide-2.webp",
    headline: "Carbon\nneutral water",
    subhead: "Nature made H₂O with three atoms.\nHuman greed added a carbon.",
    highlight: "Inspired by phytoplankton -\nWAE intend to remove it.",
    definition: {
      word: "Phytoplankton",
      phonetic: "/ˌfaɪ.təʊˈplæŋk.tən/ · noun",
      meaning:
        "Microscopic, organisms principal agents of the global carbon cycle, responsible for approximately 70% of Earth's oxygen while less than 1% of its photosynthetic biomass.",
    },
  },
  {
    id: 3,
    image: "/hero/hero-slide-3.webp",
    headline: "1% for water",
    subhead: "1% of Net Sales\n100% of Our Commitment",
    bodyCopy: "For water resilience, restoration and\naccess for all",
    legendImage: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/92453570-2bca-43ef-3dc1-01c5cd829600/public",
    footnote: {
      lines: ["Not charity.", "Not CSR", "Responsibility"],
      hashtag: "#GiveBackToWater",
    },
  },
]

// ── MAIN COMPONENT ──

export default function Home({ initialBlogs = [] }: { initialBlogs?: HomepageBlogItem[] }) {
  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0)
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1)
  const [autoScrollStopped, setAutoScrollStopped] = useState(false)
  const [solutionsModalOpen, setSolutionsModalOpen] = useState(false)
  const [isMobileHero, setIsMobileHero] = useState<boolean | null>(null)
  const mobileSnowVideoRef = useRef<HTMLVideoElement | null>(null)
  const heroTouchStartX = useRef<number | null>(null)
  const heroTouchStartY = useRef<number | null>(null)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const update = () => setIsMobileHero(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    const video = mobileSnowVideoRef.current
    if (!isMobileHero || !video) return
    video.defaultMuted = true
    video.muted = true
    video.playsInline = true
    video.setAttribute("muted", "")
    video.setAttribute("playsinline", "")
    video.setAttribute("webkit-playsinline", "")
    const playPromise = video.play()
    if (playPromise) playPromise.catch(() => {})
  }, [isMobileHero])

  useEffect(() => {
    if (autoScrollStopped) return
    const timer = setInterval(() => {
      setSlideDirection(1)
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [autoScrollStopped])

  const nextSlide = useCallback(() => {
    setSlideDirection(1)
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
  }, [])

  const prevSlide = useCallback(() => {
    setSlideDirection(-1)
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  }, [])

  const handleNextNav = useCallback(() => {
    setAutoScrollStopped(true)
    nextSlide()
  }, [nextSlide])

  const handlePrevNav = useCallback(() => {
    setAutoScrollStopped(true)
    prevSlide()
  }, [prevSlide])

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return
    heroTouchStartX.current = e.touches[0].clientX
    heroTouchStartY.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (heroTouchStartX.current === null || heroTouchStartY.current === null) return
    const touchEndX = e.changedTouches[0].clientX
    const touchEndY = e.changedTouches[0].clientY
    const diffX = heroTouchStartX.current - touchEndX
    const diffY = heroTouchStartY.current - touchEndY
    heroTouchStartX.current = null
    heroTouchStartY.current = null

    // Trigger slide change only for intentional horizontal swipes
    if (Math.abs(diffX) > 30 && Math.abs(diffX) > Math.abs(diffY)) {
      setAutoScrollStopped(true)
      if (diffX > 0) nextSlide()
      else prevSlide()
    }
  }

  const handleTouchCancel = () => {
    heroTouchStartX.current = null
    heroTouchStartY.current = null
  }
  // Purpose Carousel State (Identical to app/page.tsx)
  const [pillarActiveIndex, setPillarActiveIndex] = useState(0)
  const pillarContainerRef = useRef<HTMLDivElement>(null)

  const handlePillarScroll = () => {
    if (!pillarContainerRef.current) return
    const scrollLeft = pillarContainerRef.current.scrollLeft
    const width = pillarContainerRef.current.offsetWidth
    setPillarActiveIndex(Math.round(scrollLeft / width))
  }

  // Sustainability Earth Video position measurement (Identical to app/page.tsx)
  const waterWordRef = useRef<HTMLSpanElement>(null)
  const earthContainerRef = useRef<HTMLDivElement>(null)
  const [earthMarginLeft, setEarthMarginLeft] = useState<number>(0)

  useEffect(() => {
    const updateEarthPos = () => {
      if (waterWordRef.current && earthContainerRef.current) {
        const waterRect = waterWordRef.current.getBoundingClientRect()
        const containerRect = earthContainerRef.current.getBoundingClientRect()
        const waterCenter = waterRect.left + waterRect.width / 2

        const vw = typeof window !== "undefined" ? window.innerWidth : 1440
        const desiredVideoWidth = Math.min(412, Math.max(294, (28.58 / 100) * vw))
        const actualVideoWidth = Math.min(containerRect.width, desiredVideoWidth)

        const targetLeft = waterCenter - containerRect.left - actualVideoWidth / 2
        const maxLeft = Math.max(0, containerRect.width - actualVideoWidth)
        const clampedLeft = Math.max(0, Math.min(maxLeft, targetLeft))

        setEarthMarginLeft(clampedLeft)
      }
    }
    updateEarthPos()
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(updateEarthPos)
    }
    window.addEventListener("resize", updateEarthPos)
    return () => window.removeEventListener("resize", updateEarthPos)
  }, [])

  // Product Carousel State & Navigation
  const productScrollRef = useRef<HTMLDivElement>(null)
  const [productCanScrollLeft, setProductCanScrollLeft] = useState(false)
  const [productCanScrollRight, setProductCanScrollRight] = useState(true)
  const [productMobileActiveIndex, setProductMobileActiveIndex] = useState(0)
  const [productDescExpanded, setProductDescExpanded] = useState(false)

  const checkProductScroll = useCallback(() => {
    if (!productScrollRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = productScrollRef.current
    setProductCanScrollLeft(scrollLeft > 10)
    setProductCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10)
    const idx = Math.round(scrollLeft / 325)
    setProductMobileActiveIndex(Math.min(Math.max(idx, 0), figmaProducts.length - 1))
  }, [])

  const handleProductScrollNav = (direction: "left" | "right") => {
    if (!productScrollRef.current) return
    const scrollAmount = typeof window !== "undefined" && window.innerWidth < 768 ? 325 : 343
    productScrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    })
    setTimeout(checkProductScroll, 350)
  }

  // Solution Carousel State & Navigation
  const solutionScrollRef = useRef<HTMLDivElement>(null)
  const [solutionCanScrollLeft, setSolutionCanScrollLeft] = useState(false)
  const [solutionCanScrollRight, setSolutionCanScrollRight] = useState(true)
  const [solutionMobileActiveIndex, setSolutionMobileActiveIndex] = useState(0)
  const [solutionDescExpanded, setSolutionDescExpanded] = useState(false)
  const [sustainabilityDescExpanded, setSustainabilityDescExpanded] = useState(false)

  const checkSolutionScroll = useCallback(() => {
    if (!solutionScrollRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = solutionScrollRef.current
    setSolutionCanScrollLeft(scrollLeft > 10)
    setSolutionCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10)
    const idx = Math.round(scrollLeft / 324)
    setSolutionMobileActiveIndex(Math.min(Math.max(idx, 0), figmaSolutions.length - 1))
  }, [])

  const handleSolutionScrollNav = (direction: "left" | "right") => {
    if (!solutionScrollRef.current) return
    const scrollAmount = typeof window !== "undefined" && window.innerWidth < 768 ? 324 : 440
    solutionScrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    })
    setTimeout(checkSolutionScroll, 350)
  }

  useEffect(() => {
    checkProductScroll()
    checkSolutionScroll()
    const prodEl = productScrollRef.current
    const solEl = solutionScrollRef.current
    if (prodEl) {
      prodEl.addEventListener("scroll", checkProductScroll, { passive: true })
    }
    if (solEl) {
      solEl.addEventListener("scroll", checkSolutionScroll, { passive: true })
    }
    window.addEventListener("resize", checkProductScroll)
    window.addEventListener("resize", checkSolutionScroll)
    return () => {
      if (prodEl) prodEl.removeEventListener("scroll", checkProductScroll)
      if (solEl) solEl.removeEventListener("scroll", checkSolutionScroll)
      window.removeEventListener("resize", checkProductScroll)
      window.removeEventListener("resize", checkSolutionScroll)
    }
  }, [checkProductScroll, checkSolutionScroll])

  // Impact Section Ref
  const impactRef = useRef<HTMLElement>(null)
  const isImpactInView = useInView(impactRef, { once: true, amount: 0.3 })

  const [homepageBlogs, setHomepageBlogs] = useState<HomepageBlogItem[]>(initialBlogs)
  const [blogsLoading, setBlogsLoading] = useState(false)
  const [homepageNews, setHomepageNews] = useState<any[]>([])

  useEffect(() => {
    fetch("/api/homepage-blogs")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.blogs) && data.blogs.length > 0) {
          setHomepageBlogs(data.blogs)
        }
      })
      .catch(console.error)
      .finally(() => setBlogsLoading(false))

    fetch("/api/news-events")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          const featured = data.data.items
            .filter((i: any) => i.displayOnHomepage)
            .sort((a: any, b: any) => a.rank - b.rank)
          setHomepageNews(featured)
        }
      })
      .catch(console.error)
  }, [])

  return (
    <main className="relative bg-[#0A0A0A] text-white min-h-screen overflow-x-clip" style={{ overflowX: "clip" }}>
      {/* ── HEADER ── */}
      <Header transparentBg />

      {/* ── HERO SECTION (CAROUSEL BANNER) ── */}
      <section
        id="hero"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
        className="w-full relative h-[100svh] md:h-auto md:min-h-[100svh] md:aspect-[1440/872] flex flex-col overflow-clip touch-pan-y"
        style={{
          backgroundColor: currentSlide === 0 ? "#0D0D0D" : "#000000",
          transition: "background-color 0.5s ease",
          overflow: "clip",
          touchAction: "pan-y",
        }}
      >
        {/* Banner Viewport */}
        <div className="absolute inset-0 w-full h-full">
          {/* Layer 1: Sliding Hero Banner Backgrounds — behind snow video */}
          <div className="absolute inset-0 w-full h-full z-[1]">
            <AnimatePresence initial={false} custom={slideDirection}>
              <motion.div
                key={currentSlide}
                custom={slideDirection}
                variants={{
                  enter: (dir: number) => ({ x: dir >= 0 ? "100%" : "-100%" }),
                  center: { x: 0 },
                  exit: (dir: number) => ({ x: dir >= 0 ? "-100%" : "100%" }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute inset-0 w-full h-full"
                style={{
                  backgroundColor: currentSlide === 0 ? "#0D0D0D" : "#000000",
                }}
              >
                {currentSlide === 0 ? (
                  /* Art-directed Background: mobile preloads mobile PNG only; desktop loads crisp vector SVG */
                  <div className="absolute top-[107px] bottom-0 md:top-[130px] md:bottom-auto left-0 right-0 w-full md:aspect-[1440/691] opacity-40 md:opacity-95">
                    <LightweightRipple
                      mobileImageUrl="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531d62fc-56b7-4172-cc36-79a46cada200/public"
                      desktopImageUrl="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/5de3d44a-e3d5-415c-eed0-41108c90c900/public"
                      mobileUnoptimized
                      desktopUnoptimized
                      priority
                    />
                  </div>
                ) : (
                  <div className="relative w-full h-full bg-black">
                    {/* Background image spans full screen width & natural 1440:872 height without bottom cropping */}
                    {HERO_SLIDES[currentSlide].id === 4 ? (
                      <>
                        <div className="md:hidden absolute inset-0">
                          <LightweightRipple imageUrl="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/655ee930-e64c-4344-6bad-600f54bb4e00/public" />
                        </div>
                        <div className="hidden md:block absolute inset-0">
                          <LightweightRipple imageUrl={HERO_SLIDES[currentSlide].image!} />
                        </div>
                      </>
                    ) : (
                      <LightweightRipple imageUrl={HERO_SLIDES[currentSlide].image!} />
                    )}

                    {/* Top and bottom gradients for Carbon Neutral Water banner */}
                    {HERO_SLIDES[currentSlide].id === 2 && (
                      <>
                        <div
                          className="absolute inset-x-0 top-0 h-[35%] pointer-events-none z-[1]"
                          style={{
                            background:
                              "linear-gradient(0deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.7) 100%)",
                          }}
                        />
                        <div
                          className="absolute inset-x-0 bottom-0 h-[35%] pointer-events-none z-[1]"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.7) 100%)",
                          }}
                        />
                      </>
                    )}

                    {/* Subtle mobile gradient for text legibility */}
                    <div
                      className="md:hidden absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(to right, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.48) 55%, rgba(0,0,0,0.12) 100%)",
                      }}
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Layer 2: Snow Video Overlay — above banner images, behind hero text */}
          {isMobileHero === true && (
            <video
              ref={mobileSnowVideoRef}
              src="/hero/christmas-snow-mobile.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={(e) => {
                const v = e.currentTarget
                v.muted = true
                v.play().catch(() => {})
              }}
              onCanPlay={(e) => {
                const v = e.currentTarget
                if (v.paused) v.play().catch(() => {})
              }}
              aria-hidden="true"
              className="md:hidden absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none z-[5] mix-blend-screen"
            />
          )}
          {isMobileHero === false && (
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-0 pointer-events-none select-none z-[5] mix-blend-screen"
            >
              <div className="sticky top-0 h-[100svh] max-h-full w-full overflow-hidden">
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full"
                  style={{
                    aspectRatio: "100 / 60.367170626349896",
                    width: "max(100%, calc(100svh * 1.656529))",
                    filter: "brightness(0.92) contrast(1.25)",
                  }}
                >
                  <iframe
                    title="Snow video overlay"
                    src="https://customer-nqls4utgv1ytiyat.cloudflarestream.com/78e59603145d9231837253e005502791/iframe?muted=true&preload=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-nqls4utgv1ytiyat.cloudflarestream.com%2F78e59603145d9231837253e005502791%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false"
                    style={{
                      border: "none",
                      position: "absolute",
                      top: 0,
                      left: 0,
                      height: "100%",
                      width: "100%",
                      pointerEvents: "none",
                    }}
                    allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                    allowFullScreen={true}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Layer 3: Sliding Hero Text & Legend — above snow video */}
          <div className="absolute inset-0 w-full h-full z-[8] pointer-events-none">
            <AnimatePresence initial={false} custom={slideDirection}>
              <motion.div
                key={currentSlide}
                custom={slideDirection}
                variants={{
                  enter: (dir: number) => ({ x: dir >= 0 ? "100%" : "-100%" }),
                  center: { x: 0 },
                  exit: (dir: number) => ({ x: dir >= 0 ? "-100%" : "100%" }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                {currentSlide === 0 ? (
                  /* Hero Content Text */
                  <div className="absolute inset-0 w-full h-full z-[3] pointer-events-none flex flex-col justify-start pt-[min(22svh,190px)] md:justify-center md:pt-[30px] pb-[30px]">
                    <div className="w-full px-[24px] md:px-[7.5vw] md:flex-1 flex flex-col justify-center">
                      <div
                        className="w-[316px] max-w-full md:w-[clamp(280px,34.79vw,600px)]"
                        style={{
                          color: "#FFFFFF",
                          fontFamily: "'Inter Tight', sans-serif",
                        }}
                      >
                        <h1
                          className="text-[clamp(40px,13.74vw,54px)] md:text-[clamp(36px,5.9vw,85px)] leading-[105%] font-medium"
                          style={{
                            letterSpacing: "0%",
                            verticalAlign: "middle",
                            margin: 0,
                          }}
                        >
                          We&apos;re here <br />to disrupt the <br />status quo!
                        </h1>
                        <div className="h-[22px] md:h-[clamp(12px,1.5vw,22px)]" />
                        <p
                          className="text-[clamp(22px,7.63vw,30px)] md:text-[30px] leading-[115%] font-normal text-[#C1C1C1] md:text-[#AEAEAE]"
                          style={{
                            letterSpacing: "0%",
                            verticalAlign: "middle",
                            margin: 0,
                            fontFamily: "'Inter Tight', sans-serif",
                          }}
                        >
                          Our Green is Blue
                        </p>
                        <p
                          className="mt-[clamp(18px,3.2svh,28px)] md:mt-[clamp(24px,min(3.1vw,5.1svh),52px)] inline-flex items-center gap-[0.25em] whitespace-nowrap text-[clamp(24px,7.2vw,32px)] md:text-[clamp(24px,min(2.646vw,4.37svh),46px)]"
                          style={{
                            fontFamily: "var(--font-moontime), cursive",
                            fontWeight: 400,
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            color: "#FFFFFF",
                            marginBottom: 0,
                          }}
                        >
                          <span>Season&apos;s Greetings</span>
                          <span className="relative inline-flex items-center justify-center shrink-0">
                            <span
                              aria-hidden="true"
                              className="absolute -inset-[0.2em] rounded-full pointer-events-none"
                              style={{
                                backdropFilter: "blur(4px)",
                                WebkitBackdropFilter: "blur(4px)",
                                maskImage: "radial-gradient(closest-side, #000 50%, transparent 100%)",
                                WebkitMaskImage: "radial-gradient(closest-side, #000 50%, transparent 100%)",
                              }}
                            />
                            <img
                              src={NEW_YEAR_GLASSES_URL}
                              alt=""
                              aria-hidden="true"
                              width={253}
                              height={303}
                              className="relative h-[1.5em] w-auto object-contain shrink-0 pointer-events-none select-none"
                            />
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Mobile divider at the bottom of the hero section */}
                    <div className="md:hidden absolute bottom-0 left-0 right-0 border-b border-[#FFFFFF4D] z-[5]" />
                  </div>
                ) : (
                  <div className="relative w-full h-full">
                    {/* Mobile Slide Content (Figma 13571:3413 / 3705 / 3508 / 3603) */}
                    <div className="md:hidden absolute inset-0 w-full h-full z-[3] pointer-events-none">
                      <div className="px-[24px] w-full pt-[min(22svh,190px)]">
                        <div
                          className={`flex flex-col ${HERO_SLIDES[currentSlide].id === 2
                            ? "gap-[clamp(8px,2.8vw,14px)]"
                            : "gap-[22px]"
                            } ${HERO_SLIDES[currentSlide].id === 4 ? "max-w-[345px]" : "max-w-[316px]"
                            }`}
                        >
                          {HERO_SLIDES[currentSlide].headline && (
                            <h1
                              className="whitespace-pre-line text-white m-0"
                              style={{
                                fontFamily: "'Inter Tight', sans-serif",
                                fontWeight: 500,
                                fontSize: "clamp(40px, 13.74vw, 54px)",
                                lineHeight: "105%",
                              }}
                            >
                              {HERO_SLIDES[currentSlide].headline}
                            </h1>
                          )}

                          {HERO_SLIDES[currentSlide].id === 2 ? (
                            <div
                              className="flex flex-col gap-[clamp(6px,2vw,10px)]"
                              style={{
                                fontFamily: "'Inter Tight', sans-serif",
                                fontSize: "16px",
                                lineHeight: "115%",
                                color: "#C1C1C1",
                              }}
                            >
                              <p className="whitespace-pre-line m-0 font-normal">
                                {HERO_SLIDES[currentSlide].subhead}
                              </p>
                              <p className="whitespace-pre-line m-0 font-bold">
                                {HERO_SLIDES[currentSlide].highlight}
                              </p>
                            </div>
                          ) : (
                            HERO_SLIDES[currentSlide].subhead && (
                              <p
                                className="whitespace-pre-line m-0"
                                style={{
                                  fontFamily: "'Inter Tight', sans-serif",
                                  fontWeight: 400,
                                  fontSize:
                                    HERO_SLIDES[currentSlide].id === 3
                                      ? "clamp(22px, 7.12vw, 28px)"
                                      : "30px",
                                  lineHeight:
                                    HERO_SLIDES[currentSlide].id === 4
                                      ? "100%"
                                      : "115%",
                                  letterSpacing: "0%",
                                  verticalAlign: "middle",
                                  color: "#C1C1C1",
                                }}
                              >
                                {HERO_SLIDES[currentSlide].subhead}
                              </p>
                            )
                          )}
                        </div>

                        {/* Slide 2 Definition — placed under the main text above the carousel indicator */}
                        {HERO_SLIDES[currentSlide].id === 2 && HERO_SLIDES[currentSlide].definition && (
                          <div
                            className="mt-[clamp(10px,1.8svh,16px)] max-w-[288px]"
                            style={{
                              fontFamily: "'Inter Tight', sans-serif",
                              fontSize: "12px",
                              lineHeight: "140%",
                              color: "#FFFFFF",
                            }}
                          >
                            <p className="m-0 font-bold">{HERO_SLIDES[currentSlide].definition!.word}</p>
                            <p className="m-0 font-normal">{HERO_SLIDES[currentSlide].definition!.phonetic}</p>
                            <p className="m-0 font-normal">{HERO_SLIDES[currentSlide].definition!.meaning}</p>
                          </div>
                        )}

                        {/* Slide 3 Copy — placed under the main text above the carousel indicator */}
                        {HERO_SLIDES[currentSlide].id === 3 && (
                          <div
                            className="mt-[clamp(16px,3.2svh,28px)] max-w-[239px]"
                            style={{
                              fontFamily: "'Inter Tight', sans-serif",
                              fontWeight: 400,
                              fontSize: "16px",
                              lineHeight: "115%",
                              color: "#C1C1C1",
                            }}
                          >
                            For water resilience, restoration and access for all.
                          </div>
                        )}

                        {/* Season's Greetings (Mobile) */}
                        <p
                          className={`${HERO_SLIDES[currentSlide].id === 2
                            ? "mt-[clamp(10px,1.6svh,16px)]"
                            : "mt-[clamp(16px,2.8svh,26px)]"
                            } inline-flex items-center gap-[0.25em] whitespace-nowrap text-[clamp(24px,7.2vw,32px)]`}
                          style={{
                            fontFamily: "var(--font-moontime), cursive",
                            fontWeight: 400,
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            color: "#FFFFFF",
                            marginBottom: 0,
                          }}
                        >
                          <span>Season&apos;s Greetings</span>
                          <span className="relative inline-flex items-center justify-center shrink-0">
                            <span
                              aria-hidden="true"
                              className="absolute -inset-[0.2em] rounded-full pointer-events-none"
                              style={{
                                backdropFilter: "blur(4px)",
                                WebkitBackdropFilter: "blur(4px)",
                                maskImage: "radial-gradient(closest-side, #000 50%, transparent 100%)",
                                WebkitMaskImage: "radial-gradient(closest-side, #000 50%, transparent 100%)",
                              }}
                            />
                            <img
                              src={NEW_YEAR_GLASSES_URL}
                              alt=""
                              aria-hidden="true"
                              width={253}
                              height={303}
                              className="relative h-[1.5em] w-auto object-contain shrink-0 pointer-events-none select-none"
                            />
                          </span>
                        </p>
                      </div>

                      {/* Mobile divider at the bottom of the hero section */}
                      <div className="absolute bottom-0 left-0 right-0 border-b border-[#FFFFFF4D] z-[5]" />
                    </div>

                    {/* Desktop Slide Content & Legend positioned statically within hero */}
                    <div
                      className={`hidden md:flex absolute inset-0 w-full h-full z-[3] pointer-events-none flex-col justify-start pb-[clamp(56px,6.5svh,76px)] ${HERO_SLIDES[currentSlide].id === 2
                        ? "md:pt-[clamp(148px,13.61vw,261px)]"
                        : HERO_SLIDES[currentSlide].id === 3
                          ? "md:pt-[clamp(139px,12.78vw,245px)]"
                          : "md:pt-[clamp(155px,14.62vw,281px)]"
                        }`}
                    >
                      {/* Slide-specific Legend Image (Slide 3 Map Legend: 88x62, 30px under header, centered on header line end) */}
                      {HERO_SLIDES[currentSlide].legendImage && (
                        <div className="hidden md:block absolute top-[clamp(130px,11.11vw,175px)] right-[7.5vw] translate-x-1/2 z-[4]">
                          <Image
                            src={HERO_SLIDES[currentSlide].legendImage!}
                            alt="Water availability legend"
                            width={88}
                            height={62}
                            unoptimized
                            className="w-[88px] h-[62px] object-contain"
                          />
                        </div>
                      )}

                      <div className={`${containerClass} flex-1 flex flex-col justify-center md:justify-start`}>
                        <div
                          className={
                            HERO_SLIDES[currentSlide].id === 4
                              ? "max-w-[92vw] md:max-w-[52vw]"
                              : "max-w-[92vw] md:max-w-[56vw]"
                          }
                        >
                          {HERO_SLIDES[currentSlide].headline && (
                            <h1
                              className={`whitespace-pre-line text-white font-medium leading-[105%] m-0 ${HERO_SLIDES[currentSlide].id === 4
                                ? "text-[clamp(40px,13.74vw,54px)] md:text-[clamp(32px,min(4.86vw,8.2svh),72px)]"
                                : "text-[clamp(40px,13.74vw,54px)] md:text-[clamp(30px,min(4.72vw,8svh),72px)]"
                                }`}
                              style={{
                                fontFamily: "'Inter Tight', sans-serif",
                                letterSpacing: "0%",
                                verticalAlign: "middle",
                              }}
                            >
                              {HERO_SLIDES[currentSlide].headline}
                            </h1>
                          )}

                          {HERO_SLIDES[currentSlide].subhead && (
                            <p
                              className={`whitespace-pre-line ${HERO_SLIDES[currentSlide].id === 3
                                ? "mt-[22px] md:mt-[clamp(10px,1.2vw,16px)] text-[clamp(22px,7.12vw,28px)] md:text-[clamp(18px,min(2.5vw,4svh),36px)] leading-[110%]"
                                : HERO_SLIDES[currentSlide].id === 4
                                  ? "mt-[22px] md:mt-[clamp(14px,min(1.53vw,2.2svh),22px)] text-[clamp(22px,7.63vw,30px)] md:text-[clamp(18px,min(3.05vw,5svh),44px)] leading-[115%]"
                                  : "mt-[10px] md:mt-[clamp(6px,min(0.69vw,0.99svh),10px)] text-[16px] md:text-[clamp(15px,min(1.67vw,2.8svh),26px)] leading-[115%]"
                                }`}
                              style={{
                                fontFamily: "'Inter Tight', sans-serif",
                                fontWeight: HERO_SLIDES[currentSlide].id === 3 ? 500 : 400,
                                fontStyle: "normal",
                                letterSpacing: "0%",
                                verticalAlign: "middle",
                                color: "#C1C1C1",
                                marginBottom: 0,
                              }}
                            >
                              {HERO_SLIDES[currentSlide].subhead}
                            </p>
                          )}

                          {HERO_SLIDES[currentSlide].highlight && (
                            <p
                              className="whitespace-pre-line mt-[clamp(7px,min(0.87vw,1.35svh),13px)]"
                              style={{
                                fontFamily: "'Inter Tight', sans-serif",
                                fontWeight: 600,
                                fontStyle: "normal",
                                fontSize: "clamp(16px, min(1.94vw, 3.2svh), 28px)",
                                lineHeight: "115%",
                                letterSpacing: "0%",
                                verticalAlign: "middle",
                                color: "#C5C5C5",
                                marginBottom: 0,
                              }}
                            >
                              {HERO_SLIDES[currentSlide].highlight}
                            </p>
                          )}

                          {HERO_SLIDES[currentSlide].bodyCopy && (
                            <p
                              className="whitespace-pre-line mt-[clamp(12px,min(1.53vw,2.2svh),22px)] max-w-[clamp(300px,38vw,520px)]"
                              style={{
                                fontFamily: "'Inter Tight', sans-serif",
                                fontWeight: 400,
                                fontStyle: "normal",
                                fontSize: "clamp(14px, min(1.53vw, 2.6svh), 24px)",
                                lineHeight: "120%",
                                letterSpacing: "0%",
                                verticalAlign: "middle",
                                color: "#C1C1C1",
                                marginBottom: 0,
                              }}
                            >
                              {HERO_SLIDES[currentSlide].bodyCopy}
                            </p>
                          )}

                          {HERO_SLIDES[currentSlide].definition && (
                            <div className="mt-[clamp(12px,min(1.8vw,2.6svh),26px)] max-w-[clamp(280px,34vw,480px)]">
                              <p
                                style={{
                                  fontFamily: "'Inter Tight', sans-serif",
                                  fontWeight: 700,
                                  fontStyle: "normal",
                                  fontSize: "clamp(12px, 0.97vw, 14px)",
                                  lineHeight: "140%",
                                  letterSpacing: "0%",
                                  verticalAlign: "middle",
                                  color: "#FFFFFF",
                                  margin: 0,
                                }}
                              >
                                {HERO_SLIDES[currentSlide].definition!.word}
                              </p>
                              <p
                                style={{
                                  fontFamily: "'Inter Tight', sans-serif",
                                  fontWeight: 400,
                                  fontStyle: "normal",
                                  fontSize: "clamp(12px, 0.97vw, 14px)",
                                  lineHeight: "140%",
                                  letterSpacing: "0%",
                                  verticalAlign: "middle",
                                  color: "#C1C1C1",
                                  margin: 0,
                                }}
                              >
                                {HERO_SLIDES[currentSlide].definition!.phonetic}
                              </p>
                              <p
                                style={{
                                  fontFamily: "'Inter Tight', sans-serif",
                                  fontWeight: 400,
                                  fontStyle: "normal",
                                  fontSize: "clamp(12px, 0.97vw, 14px)",
                                  lineHeight: "140%",
                                  letterSpacing: "0%",
                                  verticalAlign: "middle",
                                  color: "#C1C1C1",
                                  margin: 0,
                                }}
                              >
                                {HERO_SLIDES[currentSlide].definition!.meaning}
                              </p>
                            </div>
                          )}

                          {HERO_SLIDES[currentSlide].footnote && (
                            <div className="mt-[clamp(20px,min(2.5vw,4.1svh),40px)] max-w-[clamp(260px,28vw,380px)]">
                              <div
                                style={{
                                  fontFamily: "'Inter Tight', sans-serif",
                                  fontWeight: 400,
                                  fontStyle: "normal",
                                  fontSize: "clamp(12px, 0.97vw, 14px)",
                                  lineHeight: "140%",
                                  letterSpacing: "0%",
                                  color: "#B5B5B5",
                                }}
                              >
                                {HERO_SLIDES[currentSlide].footnote!.lines.map((line, i) => (
                                  <p key={i} style={{ margin: 0 }}>
                                    {line}
                                  </p>
                                ))}
                              </div>
                              {HERO_SLIDES[currentSlide].footnote!.hashtag && (
                                <p
                                  className="mt-[clamp(14px,min(1.9vw,3.1svh),30px)]"
                                  style={{
                                    fontFamily: "'Inter Tight', sans-serif",
                                    fontWeight: 700,
                                    fontStyle: "normal",
                                    fontSize: "clamp(12px, 0.97vw, 14px)",
                                    lineHeight: "140%",
                                    letterSpacing: "0%",
                                    color: "#FFFFFF",
                                    marginBottom: 0,
                                  }}
                                >
                                  {HERO_SLIDES[currentSlide].footnote!.hashtag}
                                </p>
                              )}
                            </div>
                          )}

                          {/* Season's Greetings (Desktop) */}
                          <p
                            className={`inline-flex items-center gap-[0.25em] whitespace-nowrap text-[clamp(24px,min(2.646vw,4.37svh),46px)] ${HERO_SLIDES[currentSlide].id === 2
                              ? "mt-[clamp(10px,min(1.2vw,1.8svh),18px)]"
                              : HERO_SLIDES[currentSlide].id === 3
                                ? "mt-[clamp(20px,min(2.4vw,4svh),40px)]"
                                : "mt-[clamp(24px,min(3.2vw,5.2svh),52px)]"
                              }`}
                            style={{
                              fontFamily: "var(--font-moontime), cursive",
                              fontWeight: 400,
                              lineHeight: "100%",
                              letterSpacing: "0%",
                              color: "#FFFFFF",
                              marginBottom: 0,
                            }}
                          >
                            <span>Season&apos;s Greetings</span>
                            <span className="relative inline-flex items-center justify-center shrink-0">
                              <span
                                aria-hidden="true"
                                className="absolute -inset-[0.2em] rounded-full pointer-events-none"
                                style={{
                                  backdropFilter: "blur(4px)",
                                  WebkitBackdropFilter: "blur(4px)",
                                  maskImage: "radial-gradient(closest-side, #000 50%, transparent 100%)",
                                  WebkitMaskImage: "radial-gradient(closest-side, #000 50%, transparent 100%)",
                                }}
                              />
                              <img
                                src={NEW_YEAR_GLASSES_URL}
                                alt=""
                                aria-hidden="true"
                                width={253}
                                height={303}
                                className="relative h-[1.5em] w-auto object-contain shrink-0 pointer-events-none select-none"
                              />
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Mobile divider at the bottom of the hero section */}
                      <div className="md:hidden absolute bottom-0 left-0 right-0 border-b border-[#FFFFFF4D] z-[5]" />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* New Year Theme Overlay — sticky to screen bottom while hero overflows, static over changing slides */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none select-none z-[10]"
          >
            <div className="sticky top-0 h-[100svh] max-h-full w-full overflow-hidden">
              <picture className="block w-full h-full">
                <source
                  media="(min-width: 768px)"
                  srcSet="/hero/new-year-overlay-desktop.webp"
                  type="image/webp"
                />
                <img
                  src="/hero/new-year-overlay-mobile.webp"
                  alt=""
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-bottom"
                />
              </picture>
            </div>
          </div>

          {/* Slide Nav Arrows & Indicators - sticky within visible screen while hero is in view */}
          <div className="absolute inset-0 pointer-events-none z-[20]">
            <div className="sticky top-0 h-[100svh] max-h-full w-full flex items-end justify-start md:justify-center px-[28px] md:px-0 pb-[clamp(168px,22.3svh,190px)] md:pb-8">
              {/* Left Nav Arrow - 44px from left screen edge, middle of screen (desktop) */}
              <button
                type="button"
                onClick={handlePrevNav}
                aria-label="Previous slide"
                className="hidden md:block pointer-events-auto absolute left-[44px] top-1/2 -translate-y-1/2 bg-transparent border-0 p-0 text-white cursor-pointer focus:outline-none"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              {/* Right Nav Arrow - 44px from right screen edge, middle of screen (desktop) */}
              <button
                type="button"
                onClick={handleNextNav}
                aria-label="Next slide"
                className="hidden md:block pointer-events-auto absolute right-[44px] top-1/2 -translate-y-1/2 bg-transparent border-0 p-0 text-white cursor-pointer focus:outline-none"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>

              <div className="flex items-center gap-[3px] md:gap-[clamp(2px,0.2083vw,4px)] pointer-events-auto">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      setAutoScrollStopped(true)
                      setSlideDirection(idx >= currentSlide ? 1 : -1)
                      setCurrentSlide(idx)
                    }}
                    className={`h-[4.65px] md:h-[clamp(6px,0.5556vw,10px)] rounded-full md:rounded-[clamp(14px,1.3889vw,26px)] transition-all duration-300 cursor-pointer ${idx === currentSlide
                      ? "w-[12.8px] md:w-[clamp(16px,1.5278vw,28px)] bg-[#D9D9D9] md:bg-white"
                      : "w-[4.65px] md:w-[clamp(6px,0.5556vw,10px)] bg-[#5A5A5A] hover:bg-white/60"
                      }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Mobile Scroll For More indicator */}
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("purpose-section")
                  el?.scrollIntoView({ behavior: "smooth" })
                }}
                className="md:hidden pointer-events-auto absolute left-[24px] bottom-[20px] flex items-center gap-[4px] bg-transparent border-0 p-0 cursor-pointer focus:outline-none"
              >
                <span
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 500,
                    fontSize: "10px",
                    lineHeight: "100%",
                    color: "rgba(255, 255, 255, 0.6)",
                  }}
                >
                  SCROLL FOR MORE
                </span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 2.5v4.5h7" />
                  <path d="M7 4.5L9.5 7 7 9.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Status Quo Announcement Popup */}
        <StatusQuoPopup />
      </section>

      {/* Purpose, Philosophy & Practices Section */}
      <section id="purpose-section" className="relative bg-black text-white w-full border-b border-[#FFFFFF4D] md:border-b-0">
        <div className="w-full">
          <div
            ref={pillarContainerRef}
            onScroll={handlePillarScroll}
            className="w-full flex overflow-x-auto snap-x snap-mandatory hide-scrollbar md:grid md:grid-cols-3 md:overflow-visible md:border-b md:border-[#FFFFFF4D]"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`min-w-full md:min-w-0 snap-center snap-always flex flex-col items-start justify-start pt-[62px] pb-[42px] px-[24px] md:py-[clamp(64px,8.26vw,119px)] md:px-[clamp(36px,6.32vw,120px)] ${idx < 2 ? "md:border-r md:border-[#FFFFFF4D]" : ""
                  } hover:bg-[linear-gradient(146.59deg,#004063_4.52%,#000000_49.04%)] cursor-pointer group`}
              >
                <div className="flex flex-col w-full h-full justify-between">
                  <div>
                    <h2
                      className="text-[28px] md:text-[clamp(28px,2.78vw,44px)] leading-[110%] font-normal text-white"
                      style={{
                        fontFamily: "'Inter Tight', sans-serif",
                        letterSpacing: "0%",
                        verticalAlign: "middle",
                      }}
                    >
                      {pillar.title}
                    </h2>
                    <div className="h-[26px] md:h-[clamp(20px,2.22vw,32px)]" />
                    <h3
                      className="text-white group-hover:text-white text-[14px] md:text-[clamp(14px,1.11vw,18px)] leading-[100%] font-semibold md:font-bold"
                      style={{
                        fontFamily: "'Inter Tight', sans-serif",
                        letterSpacing: "0%",
                        verticalAlign: "middle",
                      }}
                    >
                      {pillar.subtitle}
                    </h3>
                    <div className="h-[22px] md:h-[clamp(8px,0.83vw,12px)]" />
                    <p
                      className="text-[#AEAEAE] group-hover:text-white text-[12px] md:text-[clamp(11px,0.83vw,14px)] leading-[145%] md:leading-[130%] font-normal transition-colors"
                      style={{
                        fontFamily: "'Manrope', sans-serif",
                        letterSpacing: "0%",
                        verticalAlign: "middle",
                      }}
                    >
                      {pillar.desc1}
                    </p>
                    <div className="h-[14px] md:h-[clamp(8px,0.83vw,12px)]" />
                    <p
                      className="text-[#AEAEAE] group-hover:text-white text-[12px] md:text-[clamp(11px,0.83vw,14px)] leading-[145%] md:leading-[130%] font-normal transition-colors"
                      style={{
                        fontFamily: "'Manrope', sans-serif",
                        letterSpacing: "0%",
                        verticalAlign: "middle",
                      }}
                    >
                      {pillar.desc2}
                    </p>
                  </div>
                  <div className="mt-[63px] md:mt-[clamp(40px,4.72vw,68px)]">
                    <Link href={pillar.href} className="contents">
                      <HoverButton theme="transparent-white" mobileCompact>
                        {(hovered) => (
                          <>
                            Know more
                            <div className="relative inline-block w-4 h-4">
                              <Image
                                src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                                alt={`${pillar.title} icon`}
                                width={16}
                                height={16}
                                className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                              />
                              <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: hovered ? 1 : 0 }}
                                transition={{ delay: hovered ? 0.3 : 0, duration: 0.5 }}
                                className="absolute top-0 left-0"
                              >
                                <Image
                                  src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/b65e6ab9-db4f-4c7a-ee12-08b6d540ab00/public"
                                  alt={`${pillar.title} icon hover`}
                                  width={16}
                                  height={16}
                                  className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                                />
                              </motion.div>
                            </div>
                          </>
                        )}
                      </HoverButton>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile carousel indicator dots */}
          <div className="w-full md:hidden px-[24px] pt-0 pb-[62px] flex justify-start items-center gap-[3px]">
            {pillars.map((_, i) => (
              <div
                key={i}
                className={`h-[4.65px] rounded-full transition-all duration-300 ${i === pillarActiveIndex ? "w-[12.8px] bg-[#D9D9D9]" : "w-[4.65px] bg-[#5A5A5A]"
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCT SECTION (UNIFIED RESPONSIVE) ── */}
      <section className="bg-black md:bg-[#0F0F0F] text-white md:border-b md:border-[#FFFFFF33] pt-[50px] pb-[32px] md:pt-[112px] md:pb-[79px] overflow-hidden">
        <div className="px-[24px] md:px-[7.5vw]">
          <div className="flex items-start justify-between gap-4 md:block">
            <div className="max-w-[203px] md:max-w-[700px]">
              <h3 className="font-['Inter_Tight'] font-normal text-[14px] md:text-[24px] leading-[115%] text-white m-0">
                Product
              </h3>
              <div className="h-[26px] md:h-[32px]" />
            </div>

            {/* Mobile Know more button */}
            <div className="pt-[47px] flex-shrink-0 md:hidden">
              <Link href="/portfolio" className="contents">
                <HoverButton theme="transparent-white" mobileCompact>
                  {(hovered) => (
                    <>
                      Know more
                      <div className="relative inline-block w-3 h-3">
                        <Image
                          src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                          alt="icon default"
                          width={12}
                          height={12}
                          className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                        />
                      </div>
                    </>
                  )}
                </HoverButton>
              </Link>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-16 mb-[42px] md:mb-[clamp(56px,6.39vw,92px)]">
            <div className="max-w-[240px] md:max-w-[700px] -mt-[56px] md:mt-0">
              <h2 className="font-['Inter_Tight'] font-medium md:font-normal text-[28px] md:text-[40px] leading-[115%] md:leading-[105%] text-white m-0">
                Water
                <br />
                Engineered at the Point of Use.
              </h2>

              <div className="hidden md:block h-[58px]" />
              <div className="hidden md:block">
                <Link href="/portfolio" className="contents">
                  <HoverButton theme="transparent-white">
                    {(hovered) => (
                      <>
                        Know More
                        <div className="relative inline-block w-4 h-4 ml-2">
                          <Image
                            src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                            alt="icon default"
                            width={16}
                            height={16}
                            className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                          />
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: hovered ? 1 : 0 }}
                            transition={{ delay: hovered ? 0.3 : 0, duration: 0.5 }}
                            className="absolute top-0 left-0"
                          >
                            <Image
                              src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/b65e6ab9-db4f-4c7a-ee12-08b6d540ab00/public"
                              alt="icon hover"
                              width={16}
                              height={16}
                              className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                            />
                          </motion.div>
                        </div>
                      </>
                    )}
                  </HoverButton>
                </Link>
              </div>
            </div>

            <div className="w-full lg:w-[clamp(360px,34vw,560px)] mt-[30px] md:mt-0">
              <p className="font-['Manrope'] font-normal text-[12px] md:text-[14px] leading-[20.15px] md:leading-[130%] text-[#AEAEAE]">
                WAE&apos;s portfolio brings together in-situ purification, water conditioning, thermal management, carbonation and hygienic dispensing to deliver application-specific potable water—
                <span className="font-bold md:font-normal text-[#AEAEAE]">mineralised or alkaline – Still or sparkling</span>
                <span className="hidden md:inline">—in conformity with BIS IS 10500 standards.</span>
                <span className="md:hidden">
                  {productDescExpanded ? (
                    <>
                      —in conformity with <span style={{ fontWeight: 400 }}>BIS IS 10500 standards</span>.{" "}
                      <button
                        type="button"
                        onClick={() => setProductDescExpanded(false)}
                        className="font-bold text-white bg-transparent border-0 p-0 cursor-pointer underline"
                      >
                        less
                      </button>
                    </>
                  ) : (
                    <>
                      ...
                      <button
                        type="button"
                        onClick={() => setProductDescExpanded(true)}
                        className="font-bold text-white bg-transparent border-0 p-0 cursor-pointer"
                      >
                        more
                      </button>
                    </>
                  )}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Unified Product Carousel Row */}
        <div
          ref={productScrollRef}
          className="w-full flex gap-[10px] sm:gap-6 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory pt-2 pl-[24px] pr-[24px] scroll-pl-[24px] md:pl-[7.5vw] md:pr-[7.5vw] md:scroll-pl-[7.5vw]"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {figmaProducts.map((prod) => {
            const cardInner = (
              <div className="flex flex-col">
                <div className="relative w-[315px] h-[430px] md:w-[clamp(240px,23.54vw,420px)] md:h-auto md:aspect-[339/506] bg-[#0B141E] md:rounded-sm overflow-hidden flex items-center justify-center border border-white/5">
                  <Image
                    src={prod.image}
                    alt={`${prod.category} - ${prod.name}`}
                    fill
                    quality={90}
                    sizes="(max-width: 768px) 315px, 24vw"
                    className="object-cover z-0"
                  />
                  <div className="absolute inset-0 bg-[#000000B2] pointer-events-none z-10 transition-opacity duration-300 group-hover:opacity-0" />
                </div>

                <div className="pt-[18px] md:pt-0 md:mt-[22px]">
                  <h3 className="font-['Manrope'] text-[12px] md:text-[16px] leading-[19.5px] md:leading-[110%] m-0">
                    <span className="font-semibold uppercase text-white">{prod.category} </span>
                    <span className="font-normal capitalize text-[#AAAAAA] md:text-[#AEAEAE]">— {prod.name}</span>
                  </h3>
                </div>
              </div>
            )

            return prod.href ? (
              <Link
                key={prod.id}
                href={prod.href}
                className="group flex-shrink-0 w-[315px] md:w-[clamp(240px,23.54vw,420px)] snap-start block"
              >
                {cardInner}
              </Link>
            ) : (
              <div
                key={prod.id}
                aria-disabled="true"
                className="group flex-shrink-0 w-[315px] md:w-[clamp(240px,23.54vw,420px)] snap-start block cursor-default"
              >
                {cardInner}
              </div>
            )
          })}
        </div>

        {/* Mobile Product Navigation & Dots */}
        <div className="mt-[22px] px-[24px] flex md:hidden items-center justify-between">
          <button
            type="button"
            onClick={() => handleProductScrollNav("left")}
            disabled={productMobileActiveIndex === 0}
            aria-label="Previous product"
            className={`w-[27px] h-[27px] rounded-full border flex items-center justify-center transition-colors ${productMobileActiveIndex === 0
              ? "border-white/25 text-white/25 cursor-not-allowed"
              : "border-white text-white cursor-pointer"
              }`}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-[3px]">
            {figmaProducts.slice(0, 4).map((_, idx) => {
              const activeDot = Math.min(productMobileActiveIndex, 3)
              return (
                <div
                  key={idx}
                  className={`h-[4.65px] rounded-full transition-all duration-300 ${idx === activeDot ? "w-[12.8px] bg-[#D9D9D9]" : "w-[4.65px] bg-[#5A5A5A]"
                    }`}
                />
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => handleProductScrollNav("right")}
            disabled={productMobileActiveIndex >= figmaProducts.length - 1}
            aria-label="Next product"
            className={`w-[27px] h-[27px] rounded-full border flex items-center justify-center transition-colors ${productMobileActiveIndex >= figmaProducts.length - 1
              ? "border-white/25 text-white/25 cursor-not-allowed"
              : "border-white text-white cursor-pointer"
              }`}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Desktop Product Navigation */}
        <div className={`hidden md:block ${containerClass}`}>
          <div className="flex items-center gap-3 mt-[50px]">
            <button
              type="button"
              onClick={() => handleProductScrollNav("left")}
              disabled={!productCanScrollLeft}
              className={`w-[41px] h-[41px] rounded-full border flex items-center justify-center transition-colors ${!productCanScrollLeft
                ? "border-white/20 text-white/20 cursor-not-allowed"
                : "border-white text-white hover:bg-white hover:text-black cursor-pointer"
                }`}
              aria-label="Previous products"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => handleProductScrollNav("right")}
              disabled={!productCanScrollRight}
              className={`w-[41px] h-[41px] rounded-full border flex items-center justify-center transition-colors ${!productCanScrollRight
                ? "border-white/20 text-white/20 cursor-not-allowed"
                : "border-white text-white hover:bg-white hover:text-black cursor-pointer"
                }`}
              aria-label="Next products"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── SOLUTIONS SECTION (UNIFIED RESPONSIVE) ── */}
      <section className="bg-black md:bg-[#0F0F0F] text-white md:border-b md:border-[#FFFFFF33] py-[48px] md:py-[clamp(60px,7.5vw,108px)] overflow-hidden">
        <div className="px-[24px] md:px-[7.5vw]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[clamp(32px,3.33vw,64px)] items-start">
            {/* Left Column: Solution Manifesto & Navigation */}
            <div className="lg:col-span-5 flex flex-col justify-between self-stretch max-w-full lg:max-w-[clamp(360px,36vw,540px)]">
              <div>
                <div className="flex items-start justify-between gap-4 md:block">
                  <div className="max-w-[203px] md:max-w-none">
                    <span className="font-['Inter_Tight'] font-normal text-[14px] md:text-[24px] leading-[115%] text-white block md:mb-[32px]">
                      Solution
                    </span>
                    <div className="h-[26px] md:hidden" />
                    <h2 className="font-['Inter_Tight'] font-medium md:font-normal text-[28px] md:text-[40px] leading-[115%] md:leading-[105%] text-white md:mb-[58px] m-0">
                      Water
                      <br />
                      Engineered as One System.
                    </h2>
                  </div>

                  {/* Mobile Know more button */}
                  <div className="pt-[47px] flex-shrink-0 md:hidden">
                    <HoverButton theme="transparent-white" mobileCompact onClick={() => setSolutionsModalOpen(true)}>
                      {(hovered) => (
                        <>
                          Know more
                          <div className="relative inline-block w-3 h-3">
                            <Image
                              src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                              alt="icon default"
                              width={12}
                              height={12}
                              className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                            />
                          </div>
                        </>
                      )}
                    </HoverButton>
                  </div>
                </div>

                {/* Desktop Know More Button */}
                <div className="hidden md:block mb-8">
                  <HoverButton theme="transparent-white" onClick={() => setSolutionsModalOpen(true)}>
                    {(hovered) => (
                      <>
                        Know More
                        <div className="relative inline-block w-4 h-4 ml-2">
                          <Image
                            src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                            alt="icon default"
                            width={16}
                            height={16}
                            className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                          />
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: hovered ? 1 : 0 }}
                            transition={{ delay: hovered ? 0.3 : 0, duration: 0.5 }}
                            className="absolute top-0 left-0"
                          >
                            <Image
                              src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/b65e6ab9-db4f-4c7a-ee12-08b6d540ab00/public"
                              alt="icon hover"
                              width={16}
                              height={16}
                              className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                            />
                          </motion.div>
                        </div>
                      </>
                    )}
                  </HoverButton>
                </div>
              </div>

              {/* Bottom Block: Manifesto Text + Desktop Nav Arrows */}
              <div className="mt-[30px] md:mt-8 lg:mt-0">
                <p className="font-['Manrope'] font-normal text-[12px] md:text-[14px] leading-[20.15px] md:leading-[130%] text-[#AAAAAA] md:text-[#AEAEAE] md:mb-4">
                  WAE integrates water treatment, membrane separation, wastewater recovery, reuse and low-carbon thermal infrastructure within a unified engineering architecture.{" "}
                  <strong className="font-bold text-[#AEAEAE]">
                    From turnkey EPC and retrofit to digital monitoring, O&amp;M and Water-as-a-Service
                  </strong>
                  <span className="hidden md:inline">
                    , our systems are engineered for higher recovery, lower resource intensity, lifecycle efficiency and measurable decarbonisation.
                  </span>
                  <span className="md:hidden">
                    {solutionDescExpanded ? (
                      <>
                        , our systems are engineered for higher recovery, lower resource intensity, lifecycle efficiency and measurable decarbonisation.{" "}
                        <button
                          type="button"
                          onClick={() => setSolutionDescExpanded(false)}
                          className="font-bold text-white bg-transparent border-0 p-0 cursor-pointer underline"
                        >
                          less
                        </button>
                      </>
                    ) : (
                      <>
                        ...
                        <button
                          type="button"
                          onClick={() => setSolutionDescExpanded(true)}
                          className="font-bold text-white bg-transparent border-0 p-0 cursor-pointer"
                        >
                          more
                        </button>
                      </>
                    )}
                  </span>
                </p>

                <div className="hidden md:block h-[58px]" />

                <div className="hidden md:flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSolutionScrollNav("left")}
                    disabled={!solutionCanScrollLeft}
                    className={`w-[41px] h-[41px] rounded-full border flex items-center justify-center transition-colors ${!solutionCanScrollLeft
                      ? "border-white/20 text-white/20 cursor-not-allowed"
                      : "border-white text-white hover:bg-white hover:text-black cursor-pointer"
                      }`}
                    aria-label="Previous solutions"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSolutionScrollNav("right")}
                    disabled={!solutionCanScrollRight}
                    className={`w-[41px] h-[41px] rounded-full border flex items-center justify-center transition-colors ${!solutionCanScrollRight
                      ? "border-white/20 text-white/20 cursor-not-allowed"
                      : "border-white text-white hover:bg-white hover:text-black cursor-pointer"
                      }`}
                    aria-label="Next solutions"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Unified Solution Cards */}
            <div className="lg:col-span-7 -mx-[24px] md:mx-0 md:-mr-[7.5vw]">
              <div
                ref={solutionScrollRef}
                className="flex gap-[10px] md:gap-6 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory px-[24px] scroll-pl-[24px] md:pl-0 md:pr-[7.5vw] md:scroll-pr-[7.5vw]"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {figmaSolutions.map((sol) => (
                  <div
                    key={sol.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSolutionsModalOpen(true)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        setSolutionsModalOpen(true)
                      }
                    }}
                    className="group flex-shrink-0 w-[313.86px] h-[520px] md:w-[clamp(260px,29.72vw,520px)] md:h-auto md:aspect-[428/690] snap-start relative rounded-sm overflow-hidden block cursor-pointer border border-white/10 md:border-0"
                  >
                    <Image
                      src={sol.image}
                      alt={sol.title.replace(/\n/g, " ")}
                      fill
                      quality={90}
                      sizes="(max-width: 768px) 314px, 30vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-[#00000099] pointer-events-none transition-opacity duration-300 group-hover:opacity-0" />
                    <div
                      className="absolute inset-x-0 bottom-0 h-[93%] pointer-events-none transition-opacity duration-300 group-hover:opacity-0"
                      style={{
                        background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex justify-between items-end z-10 transition-opacity duration-300 group-hover:opacity-0">
                      <h3 className="font-['Inter_Tight'] text-[19px] md:text-[20px] leading-[22.8px] md:leading-[125%] font-normal text-white whitespace-pre-line m-0">
                        {sol.title}
                      </h3>
                      <div className="flex items-center text-white pb-1">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Solutions Navigation & Dots */}
          <div className="mt-[22px] flex md:hidden items-center justify-between">
            <button
              type="button"
              onClick={() => handleSolutionScrollNav("left")}
              disabled={solutionMobileActiveIndex === 0}
              aria-label="Previous solution"
              className={`w-[27px] h-[27px] rounded-full border flex items-center justify-center transition-colors ${solutionMobileActiveIndex === 0
                ? "border-white/25 text-white/25 cursor-not-allowed"
                : "border-white text-white cursor-pointer"
                }`}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex items-center gap-[3px]">
              {figmaSolutions.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-[4.65px] rounded-full transition-all duration-300 ${idx === solutionMobileActiveIndex ? "w-[12.8px] bg-[#D9D9D9]" : "w-[4.65px] bg-[#5A5A5A]"
                    }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleSolutionScrollNav("right")}
              disabled={solutionMobileActiveIndex >= figmaSolutions.length - 1}
              aria-label="Next solution"
              className={`w-[27px] h-[27px] rounded-full border flex items-center justify-center transition-colors ${solutionMobileActiveIndex >= figmaSolutions.length - 1
                ? "border-white/25 text-white/25 cursor-not-allowed"
                : "border-white text-white cursor-pointer"
                }`}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── SUSTAINABILITY SECTION (UNIFIED RESPONSIVE) ── */}
      <section className="bg-black text-white border-b border-[#2C2C2C] md:border-[#FFFFFF4D] pt-[62px] pb-[76px] px-[24px] md:pt-[108px] md:pb-[68px] md:px-[7.5vw]">
        <div className="w-full">
          <h3 className="font-['Inter_Tight'] font-medium md:font-normal text-[14px] md:text-[24px] leading-[14.3px] md:leading-[110%] text-white m-0">
            Sustainability
          </h3>
          <div className="h-[26px] md:h-[32px]" />

          <div className="flex flex-col md:flex-row justify-between items-stretch w-full gap-6 lg:gap-10">
            {/* Heading & Subtitle */}
            <div className="w-full md:w-[clamp(320px,35vw,490px)] relative flex flex-col flex-shrink-0">
              <h2 className="font-['Inter_Tight'] font-normal text-[28px] md:text-[40px] leading-[36.4px] md:leading-[110%] text-white m-0">
                Earth, Our Only<br className="hidden md:inline" /> Shareholder
              </h2>
              <div className="h-[16px] md:h-[32px]" />
              <p className="font-['Manrope'] font-normal text-[12px] md:text-[14px] leading-[20.15px] md:leading-[100%] text-[#AAAAAA] md:text-[#AEAEAE] m-0">
                A ledger of people, planet, and profit and the <span ref={waterWordRef}>water</span> that connects them all.
              </p>
              <div className="hidden md:block h-[82px]" />
            </div>

            {/* Quote & Author (shown after video on mobile via order, top-right on desktop) */}
            <div className="hidden md:flex flex-col justify-between flex-1 min-w-0 max-w-[650px]">
              <div>
                <h3
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(28px, 2.78vw, 40px)",
                    lineHeight: "105%",
                    color: "#AEAEAE",
                  }}
                >
                  <span className="whitespace-nowrap">“He who knows that <span style={{ color: "#FFFFFF" }}>enough is </span></span><br />
                  <span className="whitespace-nowrap"><span style={{ color: "#FFFFFF" }}>enough</span> will always have <span style={{ color: "#FFFFFF" }}>enough.</span> ”</span>
                </h3>
                <div className="h-[35px]" />
                <div className="w-full flex justify-end">
                  <span className="font-['Inter_Tight'] font-medium text-[16px] leading-[105%] text-white">
                    - Lao Tzu
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Button & Earth Video + Text Columns */}
          <div className="flex flex-col md:flex-row justify-between items-start w-full gap-6 lg:gap-10 mt-[46px] md:mt-0">
            {/* Left Column - Desktop Button & Earth Video */}
            <div className="w-full md:w-[clamp(320px,35vw,490px)] flex flex-col relative flex-shrink-0">
              <div className="hidden md:flex relative z-20 items-start h-[49px]">
                <Link href="/sustainability" className="contents">
                  <HoverButton theme="transparent-white">
                    {(hovered) => (
                      <>
                        Know More
                        <div className="relative inline-block w-4 h-4">
                          <Image
                            src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                            alt="icon default"
                            width={16}
                            height={16}
                            className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                          />
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: hovered ? 1 : 0 }}
                            transition={{ delay: hovered ? 0.3 : 0, duration: 0.5 }}
                            className="absolute top-0 left-0"
                          >
                            <Image
                              src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/b65e6ab9-db4f-4c7a-ee12-08b6d540ab00/public"
                              alt="icon hover"
                              width={16}
                              height={16}
                              className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                            />
                          </motion.div>
                        </div>
                      </>
                    )}
                  </HoverButton>
                </Link>
              </div>

              {/* Single Earth Video */}
              <div ref={earthContainerRef} className="w-full flex justify-center md:block relative z-0 overflow-hidden">
                <div
                  className="relative w-full max-w-[347px] md:max-w-full aspect-[347/297] md:aspect-auto md:w-[clamp(294px,28.58vw,412px)] md:h-[clamp(252px,24.5vw,353px)] md:[margin-left:var(--earth-ml)]"
                  style={{
                    ["--earth-ml" as any]: `${earthMarginLeft}px`,
                    overflow: "hidden",
                    transform: "translateY(-5%) scaleX(-1)",
                  }}
                >
                  <div style={{ position: "relative", width: "100%", height: "100%" }}>
                    <iframe
                      title="Earth sustainability visualization"
                      src="https://customer-nqls4utgv1ytiyat.cloudflarestream.com/d504f9762d02a41de4b5b5010d52e126/iframe?muted=true&preload=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-nqls4utgv1ytiyat.cloudflarestream.com%2Fd504f9762d02a41de4b5b5010d52e126%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false"
                      style={{
                        border: "none",
                        position: "absolute",
                        top: 0,
                        left: 0,
                        height: "100%",
                        width: "100%",
                        pointerEvents: "none",
                      }}
                      allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                      allowFullScreen={true}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Quote (non-heading so no duplicate H3) */}
            <div className="md:hidden mt-[14px]">
              <p className="font-['Inter_Tight'] font-normal text-[28px] leading-[33.48px] text-[#AAAAAA]">
                “He who knows that <span className="text-white">enough is enough</span> will always have enough.”
              </p>
              <div className="w-full flex justify-end pt-[20px]">
                <span className="font-['Inter_Tight'] font-normal text-[14px] leading-[15.12px] text-white">
                  — Lao Tzu
                </span>
              </div>
            </div>

            {/* Right Column - Text Columns + Statement */}
            <div className="relative z-10 flex flex-col justify-between flex-1 min-w-0 max-w-[650px] self-stretch md:pb-[70px]">
              <div>
                <div className="hidden md:flex h-[49px] flex-col justify-start">
                  <div className="w-full h-px bg-[#FFFFFF4D]" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] md:gap-8 lg:gap-12 relative z-10 font-['Manrope'] font-normal text-[12px] md:text-[14px] leading-[18.6px] md:leading-[140%] text-[#AAAAAA] md:text-[#AEAEAE]">
                  <p>
                    It does not attend AGMs. It signs no term sheets. It cannot vote against us. But before there were contracts, there was Earth. Before there were compliance frameworks
                    <span className="hidden md:inline">
                      , there was water. And before there were boards and balance sheets, there was a responsibility to protect what sustains life. For us, this recognition is not philosophical. It is operational.
                    </span>
                    <span className="md:hidden">
                      {sustainabilityDescExpanded ? (
                        <>
                          , there was water. And before there were boards and balance sheets, there was a responsibility to protect what sustains life. For us, this recognition is not philosophical. It is operational.{" "}
                          <button
                            type="button"
                            onClick={() => setSustainabilityDescExpanded(false)}
                            className="font-bold text-white bg-transparent border-0 p-0 cursor-pointer underline"
                          >
                            less
                          </button>
                        </>
                      ) : (
                        <>
                          ....
                          <button
                            type="button"
                            onClick={() => setSustainabilityDescExpanded(true)}
                            className="font-bold text-white bg-transparent border-0 p-0 cursor-pointer"
                          >
                            more
                          </button>
                        </>
                      )}
                    </span>
                  </p>

                  <p className="hidden md:block">
                    Our manifesto begins with a simple, unwavering premise: The environment is not a stakeholder in our business. It is the context within which our business is allowed to exist. In this view, sustainability is not an initiative layered onto business strategy. It is the condition that determines whether that strategy is viable at all.
                  </p>
                </div>
              </div>

              <div className="mt-[20px] md:mt-8 lg:mt-12">
                <p className="font-['Manrope'] font-normal text-[16px] md:text-[22px] leading-[22px] md:leading-[120%] text-[#AEAEAE]">
                  This is our account of stewardship to the only shareholder that was always there - Earth.
                </p>
              </div>

              {/* Mobile Know more button */}
              <div className="flex md:hidden mt-[28px]">
                <Link href="/sustainability" className="contents">
                  <HoverButton theme="transparent-white">
                    {(hovered) => (
                      <>
                        Know more
                        <div className="relative inline-block w-3.5 h-3.5">
                          <Image
                            src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                            alt="icon default"
                            width={14}
                            height={14}
                            className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                          />
                        </div>
                      </>
                    )}
                  </HoverButton>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SUSTAINABILITY IMPACT SECTION (UNIFIED RESPONSIVE) ── */}
      <section
        ref={impactRef}
        className="relative text-white w-full overflow-hidden border-t border-[#2C2C2C] md:border-t-0"
        style={{
          background: "linear-gradient(146.59deg, #004063 4.52%, #000000 49.04%)",
        }}
      >
        <img
          src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/374f4710-d942-4059-e39c-b5fc24283700/public"
          alt=""
          loading="lazy"
          decoding="async"
          className="hidden md:block absolute top-0 right-0 h-full w-auto opacity-70 object-cover object-right pointer-events-none select-none z-0"
          style={{
            WebkitMaskImage: "linear-gradient(to right, transparent, black 15%)",
            maskImage: "linear-gradient(to right, transparent, black 15%)",
          }}
        />
        <div
          className="md:hidden absolute inset-0 pointer-events-none z-0"
          style={{
            background: "linear-gradient(145deg, rgba(0, 54, 80, 1) 0%, rgba(7, 20, 27, 1) 38%, rgba(0, 0, 0, 1) 72%)",
          }}
        />
        <div className="md:hidden absolute top-[176px] -left-[16px] w-[calc(100%+16px)] h-[505px] pointer-events-none select-none z-0 opacity-70 overflow-hidden">
          <Image
            src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/5de3d44a-e3d5-415c-eed0-41108c90c900/public"
            alt=""
            fill
            unoptimized
            className="object-cover object-[32%_center]"
          />
        </div>

        <div className="w-full relative z-10 pt-[77px] pb-0 px-[25px] md:py-[124px] md:px-[7.5vw]">
          <div className="flex flex-col justify-between h-full">
            <div className="max-w-[600px]">
              <h2 className="font-['Inter_Tight'] font-medium md:font-normal text-[13px] md:text-[40px] leading-[14.3px] md:leading-[110%] text-white m-0">
                Impact
              </h2>
              <div className="h-[16px] md:h-[10px]" />
              <p className="font-['Inter_Tight'] font-normal text-[28px] md:text-[20px] leading-[36.4px] md:leading-[110%] text-white m-0">
                Real numbers. Real results.
              </p>
              <div className="h-[16px] md:h-[32px]" />
              <p className="font-['Manrope'] font-normal text-[12px] md:text-[14px] leading-[20.15px] md:leading-[130%] text-[#AAAAAA] md:text-[#AEAEAE] md:max-w-[32.91vw] m-0">
                Measured outcomes that demonstrate how our systems reduce environmental footprint at scale.
              </p>
              <div className="h-[28px] md:h-[46px]" />
              <Link href="/sustainability" className="contents">
                <HoverButton theme="transparent-white" mobileCompact>
                  {(hovered) => (
                    <>
                      Know More
                      <div className="relative inline-block w-3 h-3 md:w-4 md:h-4">
                        <Image
                          src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                          alt="icon default"
                          width={16}
                          height={16}
                          className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                        />
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: hovered ? 1 : 0 }}
                          transition={{ delay: hovered ? 0.3 : 0, duration: 0.5 }}
                          className="hidden md:block absolute top-0 left-0"
                        >
                          <Image
                            src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/b65e6ab9-db4f-4c7a-ee12-08b6d540ab00/public"
                            alt="icon hover"
                            width={16}
                            height={16}
                            className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                          />
                        </motion.div>
                      </div>
                    </>
                  )}
                </HoverButton>
              </Link>
            </div>

            <div className="mt-[60px] md:mt-[150px]">
              <div className="grid grid-cols-1 md:grid-cols-2 md:max-w-[45.55vw]">
                {/* Tonnes CO₂ emissions saved */}
                <div className="h-[125px] md:h-auto border-b-[0.8px] md:border-b-0 md:border-r border-white/25 md:border-white/20 flex flex-col justify-center md:p-8 md:pl-0">
                  <Counter value={1012120.45} suffix="+" trigger={isImpactInView} />
                  <p className="pt-[12px] md:pt-0 font-['Manrope'] font-normal text-[14px] md:text-[18px] leading-[21px] md:leading-[100%] text-[#AAAAAA] md:text-[#AEAEAE]">
                    Tonnes CO₂ emissions saved
                  </p>
                </div>

                <div className="hidden md:block p-8" />

                {/* Million gallons of water saved */}
                <div className="h-[125px] md:h-auto border-b-[0.8px] md:border-b-0 md:border-r md:border-t border-white/25 md:border-white/20 flex flex-col justify-center md:p-8 md:pl-0">
                  <Counter value={12185.45} suffix="+" trigger={isImpactInView} />
                  <p className="pt-[12px] md:pt-0 font-['Manrope'] font-normal text-[14px] md:text-[18px] leading-[21px] md:leading-[100%] text-[#AAAAAA] md:text-[#AEAEAE]">
                    Million gallons of water saved
                  </p>
                </div>

                {/* Tonnes plastic removed */}
                <div className="h-[125px] md:h-auto border-b-[0.8px] md:border-b-0 md:border-t border-white/25 md:border-white/20 flex flex-col justify-center md:p-8">
                  <Counter value={22253.65} suffix="+" trigger={isImpactInView} />
                  <p className="pt-[12px] md:pt-0 font-['Manrope'] font-normal text-[14px] md:text-[18px] leading-[21px] md:leading-[100%] text-[#AAAAAA] md:text-[#AEAEAE]">
                    Tonnes plastic removed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hidden md:block w-full bg-black">
        <div className="w-full h-px bg-white/20" />
      </div>

      {/* BLOGS / PERSPECTIVES SECTION (UNIFIED RESPONSIVE) */}
      <section className="bg-[#010101] md:bg-black text-white py-[62px] md:py-[123px] md:px-[7.5vw] overflow-hidden">
        <div className="w-full">
          <div className="px-[24px] md:px-0 flex justify-between items-start w-full">
            <div className="flex-1">
              <h2 className="font-['Inter_Tight'] font-normal text-[28px] md:text-[40px] leading-[36.4px] md:leading-[110%] text-white mb-[16px] md:mb-[20px]">
                Perspectives
              </h2>
              <p className="font-['Manrope'] font-normal text-[12px] md:text-[14px] leading-[20.15px] md:leading-[140%] text-[#AAAAAA] md:text-[#AEAEAE] md:max-w-[450px] mb-[56px] md:mb-[60px]">
                WAE publishes perspectives on climate, water, and sustainability — because good water companies think beyond the tap.
              </p>
            </div>
            <div className="hidden md:block flex-shrink-0">
              <HoverButton href="/perspectives" theme="transparent-white-black-hover">
                {(hovered) => (
                  <>
                    Know More
                    <div className="relative inline-block w-4 h-4 ml-2">
                      <Image
                        src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                        alt="icon default"
                        width={16}
                        height={16}
                        className={hovered ? "brightness-0" : "brightness-0 invert"}
                      />
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hovered ? 1 : 0 }}
                        transition={{ delay: hovered ? 0.3 : 0, duration: 0.5 }}
                        className="absolute top-0 left-0"
                      >
                        <Image
                          src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/b65e6ab9-db4f-4c7a-ee12-08b6d540ab00/public"
                          alt="icon hover"
                          width={16}
                          height={16}
                          className={hovered ? "brightness-0" : "brightness-0 invert"}
                        />
                      </motion.div>
                    </div>
                  </>
                )}
              </HoverButton>
            </div>
          </div>

          <div
            className="w-full flex gap-[10px] overflow-x-auto hide-scrollbar snap-x snap-mandatory px-[24px] scroll-pl-[24px] md:px-0 md:grid md:grid-cols-3 md:gap-x-12 md:overflow-visible"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {blogsLoading ? (
              [0, 1, 2].map((i) => (
                <div key={i} className="w-[330px] md:w-auto flex-shrink-0 md:border-l border-white/20 md:pl-8">
                  <div className="relative w-full h-[245px] md:h-auto md:aspect-square overflow-hidden mb-6 bg-white/5 animate-pulse" />
                  <div className="h-5 bg-white/5 animate-pulse mb-2 w-3/4" />
                  <div className="h-4 bg-white/5 animate-pulse mb-1 w-full" />
                  <div className="h-4 bg-white/5 animate-pulse mb-6 w-2/3" />
                  <div className="h-3 bg-white/5 animate-pulse w-24" />
                </div>
              ))
            ) : homepageBlogs.length > 0 ? (
              homepageBlogs.map((blog) => {
                const categorySlug = blog.category
                  .toLowerCase()
                  .trim()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/(^-|-$)/g, "")
                const blogUrl = `/perspectives/${categorySlug}/${blog.id}`
                return (
                  <div
                    key={blog.id}
                    className="w-[330px] min-h-[455px] md:w-auto md:min-h-0 flex-shrink-0 snap-start border-r-[0.8px] border-[#333333] last:border-r-0 pr-[14px] last:pr-0 md:border-r-0 md:pr-0 md:border-l md:border-white/20 md:pl-8 flex flex-col justify-between"
                  >
                    <Link href={blogUrl} className="contents">
                      <div className="group cursor-pointer flex flex-col h-full justify-between">
                        <div>
                          <div className="relative w-full h-[245px] md:h-auto md:aspect-square overflow-hidden md:mb-6">
                            {blog.heroImage ? (
                              <Image
                                src={blog.heroImage}
                                alt={blog.title}
                                fill
                                quality={90}
                                sizes="(max-width: 768px) 330px, 28vw"
                                className="object-cover transition-all duration-700 grayscale group-hover:grayscale-0"
                              />
                            ) : (
                              <div className="w-full h-full bg-white/5 flex items-center justify-center">
                                <span style={{ color: "#AEAEAE", fontSize: "11px" }}>No Image</span>
                              </div>
                            )}
                          </div>
                          <div className="pt-[22px] md:pt-0 md:min-h-[80px] md:mb-[16px]">
                            <h3 className="font-['Inter_Tight'] font-normal text-[18px] leading-[23.4px] md:leading-[130%] text-white m-0">
                              {blog.title}
                            </h3>
                          </div>
                          <p className="pt-[15px] md:pt-0 font-['Manrope'] font-normal text-[12px] leading-[18px] md:leading-[140%] text-[#AAAAAA] md:text-[#AEAEAE] md:mb-[32px]">
                            {blog.description}
                          </p>
                        </div>
                        <div className="pt-[30px] md:pt-0 flex items-center gap-2">
                          <span className="font-['Manrope'] md:font-['Inter_Tight'] font-normal text-[12px] leading-[18px] text-white underline underline-offset-[4px]">
                            Read Article
                          </span>
                          <svg
                            className="hidden md:block"
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </Link>
                  </div>
                )
              })
            ) : (
              <div className="col-span-3 py-16 text-center md:border-l border-white/20 md:pl-8 w-full">
                <p className="font-['Manrope'] text-[13px] text-[#AEAEAE]">
                  No blogs featured yet. Select up to 3 in the CMS to display them here.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MEDIA & UPDATES / MENTIONED SECTION (UNIFIED RESPONSIVE) */}
      <section className="bg-black text-white px-[24px] pt-[62px] pb-[64px] md:pt-[123px] md:pb-[123px] md:px-[7.5vw] border-t border-[#2C2C2C] md:border-[#FFFFFF4D] relative overflow-hidden">
        <div className="w-full">
          <h3 className="font-['Inter_Tight'] font-medium md:font-normal text-[13px] md:text-[24px] leading-[14.3px] md:leading-[110%] text-white m-0">
            Mentioned
          </h3>
          <div className="h-[16px] md:h-[26px]" />
          <div className="flex justify-between items-start w-full">
            <h2 className="font-['Inter_Tight'] font-normal text-[28px] md:text-[40px] leading-[36.4px] md:leading-[110%] text-white mb-[46px] md:mb-[80px] md:max-w-[800px] m-0">
              Stay informed with our latest media coverage and announcements
            </h2>
            <div className="hidden md:block flex-shrink-0">
              <HoverButton href="/news-and-updates" theme="transparent-white-black-hover">
                {(hovered) => (
                  <>
                    Know More
                    <div className="relative inline-block w-4 h-4">
                      <Image
                        src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                        alt="icon default"
                        width={16}
                        height={16}
                        className={hovered ? "brightness-0" : "brightness-0 invert"}
                      />
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hovered ? 1 : 0 }}
                        transition={{ delay: hovered ? 0.3 : 0, duration: 0.5 }}
                        className="absolute top-0 left-0"
                      >
                        <Image
                          src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/b65e6ab9-db4f-4c7a-ee12-08b6d540ab00/public"
                          alt="icon hover"
                          width={16}
                          height={16}
                          className={hovered ? "brightness-0" : "brightness-0 invert"}
                        />
                      </motion.div>
                    </div>
                  </>
                )}
              </HoverButton>
            </div>
          </div>

          <div className="flex flex-col gap-[34px] md:grid md:grid-cols-12 md:gap-8">
            {/* Column 1 (Primary News Item 0) */}
            <div className="md:col-span-4 pb-[28px] border-b border-[#303030] md:pb-0 md:border-b-0 group cursor-pointer">
              {homepageNews[0] ? (
                <Link href={homepageNews[0].link} className="block">
                  <div className="relative w-full h-[198px] md:h-auto md:aspect-[1.8/1] overflow-hidden md:mb-6">
                    <Image
                      src={homepageNews[0].imageUrl}
                      alt={homepageNews[0].title}
                      fill
                      sizes="(max-width: 768px) 100vw, 30vw"
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  <div className="pt-[16px] md:pt-0 flex items-center justify-between gap-4 md:block">
                    <h3 className="line-clamp-1 md:line-clamp-none font-['Inter_Tight'] font-normal text-[14px] md:text-[18px] leading-[22.95px] md:leading-[130%] text-white md:mb-[18px] m-0">
                      {homepageNews[0].title}
                    </h3>
                    <div className="relative w-3.5 h-3.5 flex-shrink-0 md:hidden">
                      <Image
                        src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                        alt="arrow"
                        width={14}
                        height={14}
                        className="brightness-0 invert"
                      />
                    </div>
                  </div>
                  <p className="hidden md:block font-['Manrope'] font-normal text-[14px] leading-[130%] text-[#AEAEAE]">
                    {homepageNews[0].description}
                  </p>
                </Link>
              ) : (
                <div className="w-full h-[198px] md:h-auto md:aspect-[1.8/1] bg-white/5 animate-pulse rounded" />
              )}
            </div>

            {/* Column 2 (Primary News Item 1) */}
            <div className="md:col-span-4 pb-[28px] border-b border-[#303030] md:pb-0 md:border-b-0 group cursor-pointer">
              {homepageNews[1] ? (
                <Link href={homepageNews[1].link} className="block">
                  <div className="relative w-full h-[198px] md:h-auto md:aspect-[1.8/1] overflow-hidden md:mb-6">
                    <Image
                      src={homepageNews[1].imageUrl}
                      alt={homepageNews[1].title}
                      fill
                      sizes="(max-width: 768px) 100vw, 30vw"
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  <div className="pt-[16px] md:pt-0 flex items-center justify-between gap-4 md:block">
                    <h3 className="line-clamp-1 md:line-clamp-none font-['Inter_Tight'] font-normal text-[14px] md:text-[18px] leading-[22.95px] md:leading-[130%] text-white md:mb-[18px] m-0">
                      {homepageNews[1].title}
                    </h3>
                    <div className="relative w-3.5 h-3.5 flex-shrink-0 md:hidden">
                      <Image
                        src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                        alt="arrow"
                        width={14}
                        height={14}
                        className="brightness-0 invert"
                      />
                    </div>
                  </div>
                  <p className="hidden md:block font-['Manrope'] font-normal text-[14px] leading-[130%] text-[#AEAEAE]">
                    {homepageNews[1].description}
                  </p>
                </Link>
              ) : (
                <div className="w-full h-[198px] md:h-auto md:aspect-[1.8/1] bg-white/5 animate-pulse rounded" />
              )}
            </div>

            {/* Column 3 (Sidebar News Items 2-4 on desktop; Item 2 on mobile) */}
            <div className="md:col-span-4 flex flex-col gap-6 justify-between">
              {homepageNews.slice(2, 5).map((item, i) => (
                <Link
                  href={item.link}
                  key={item.id}
                  className={`${i > 0 ? "hidden md:flex" : "block pb-[28px] border-b border-[#303030] md:pb-0 md:border-b-0 md:flex"} md:gap-6 items-start group cursor-pointer`}
                >
                  <div className="relative w-full h-[198px] md:w-[140px] md:h-auto md:aspect-[1.4/1] flex-shrink-0 overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 140px"
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  <div className="pt-[16px] md:pt-0 flex items-center justify-between gap-4 md:flex-col md:items-start md:gap-2">
                    <h4 className="line-clamp-1 md:line-clamp-none font-['Inter_Tight'] font-normal text-[14px] md:text-[16px] leading-[22.95px] md:leading-[130%] text-white m-0">
                      {item.title}
                    </h4>
                    <div className="relative w-3.5 h-3.5 flex-shrink-0 md:hidden">
                      <Image
                        src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                        alt="arrow"
                        width={14}
                        height={14}
                        className="brightness-0 invert"
                      />
                    </div>
                    <p className="hidden md:block font-['Manrope'] font-normal text-[12px] leading-[140%] text-[#AEAEAE] line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
              {homepageNews.slice(2, 5).length === 0 && (
                <div className="w-full h-full bg-white/5 animate-pulse rounded" />
              )}
            </div>
          </div>
        </div>

        {/* Mobile Bottom Gradient + Explore more CTA */}
        <div
          className="md:hidden absolute inset-x-0 bottom-0 h-[209px] z-10 flex items-end justify-center pb-[28px] pointer-events-none"
          style={{
            background: "linear-gradient(0deg, rgba(15, 15, 15, 1) 1%, rgba(0, 0, 0, 1) 24%, rgba(0, 0, 0, 0) 100%)",
          }}
        >
          <div className="pointer-events-auto relative z-10">
            <Link href="/news-and-updates" className="contents">
              <HoverButton theme="transparent-white" mobileCompact>
                {() => <span>Explore more</span>}
              </HoverButton>
            </Link>
          </div>
          {/* Gradient veil overlaying the button as well */}
          <div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              background: "linear-gradient(0deg, rgba(15, 15, 15, 0.65) 0%, rgba(0, 0, 0, 0.3) 40%, rgba(0, 0, 0, 0) 100%)",
            }}
          />
        </div>
      </section>

      {/* ── THE TERRITORY AHEAD / REIMAGINE WORK (UNIFIED RESPONSIVE) ── */}
      <section className="bg-black text-white px-[24px] pt-[44px] pb-[62px] md:px-[7.5vw] md:py-[112px] md:border-t md:border-b md:border-[#FFFFFF33]">
        <div className="w-full">
          <h3 className="hidden md:block font-['Inter_Tight'] font-normal text-[24px] leading-[110%] text-white mb-[32px] m-0">
            Reimagine Work
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Heading and Desktop JOIN US CTA */}
            <div className="flex flex-col justify-start items-start">
              <h2 className="font-['Inter_Tight'] font-medium md:font-normal text-[13px] md:text-[40px] leading-[14.3px] md:leading-[110%] tracking-[0.02em] md:tracking-normal text-white m-0">
                The Territory<br className="hidden md:inline" /> Ahead
              </h2>

              <div className="hidden md:block h-[58px]" />

              <div className="hidden md:block">
                <Link href="/join-wae" className="contents">
                  <HoverButton theme="transparent-white">
                    {(hovered) => (
                      <>
                        <span className="uppercase tracking-wider">JOIN US</span>
                        <div className="relative inline-block w-4 h-4 ml-2">
                          <Image
                            src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                            alt="icon default"
                            width={16}
                            height={16}
                            className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                          />
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: hovered ? 1 : 0 }}
                            transition={{ delay: hovered ? 0.3 : 0, duration: 0.5 }}
                            className="absolute top-0 left-0"
                          >
                            <Image
                              src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/b65e6ab9-db4f-4c7a-ee12-08b6d540ab00/public"
                              alt="icon hover"
                              width={16}
                              height={16}
                              className={hovered ? "filter-wae-blue" : "brightness-0 invert"}
                            />
                          </motion.div>
                        </div>
                      </>
                    )}
                  </HoverButton>
                </Link>
              </div>
            </div>

            {/* Middle Column: Do / Disrupt/Change the status quo. Or become it. */}
            <div className="flex flex-col justify-between mt-[40px] md:mt-0">
              <div>
                <div className="font-['Inter_Tight'] font-medium text-[22px] md:text-[clamp(20px,1.8vw,28px)] leading-[22.44px] md:leading-[120%] tracking-[-0.0764em] md:tracking-normal text-white pb-[12px] md:pb-0">
                  Do/
                </div>
                <div className="hidden md:block h-[16px]" />
                <div className="font-['Inter_Tight'] font-bold text-[32px] md:text-[clamp(24px,2.78vw,44px)] leading-[42.84px] md:leading-[105%] text-[#767776] md:text-[#6E6E6E]">
                  Disrupt/Change
                </div>
                <div className="hidden md:block h-[6px]" />
                <div className="font-['Inter_Tight'] font-bold text-[32px] md:text-[clamp(24px,2.78vw,44px)] leading-[42.84px] md:leading-[105%] text-white">
                  the status quo.
                </div>
                <div className="hidden md:block h-[16px]" />
                <div className="pt-[8px] md:pt-0 font-['Inter_Tight'] font-medium text-[16px] md:text-[clamp(20px,1.8vw,28px)] leading-[24.48px] md:leading-[120%] tracking-[-0.03em] md:tracking-normal text-white">
                  Or become it.
                </div>
              </div>

              <div className="pt-[25px] md:pt-0 md:mt-[68px]">
                <p className="font-['Manrope'] md:font-['Inter_Tight'] font-normal text-[12px] md:text-[14px] leading-[18px] md:leading-[120%] text-[#AAAAAA] md:text-[#AEAEAE] m-0">
                  — Mark Shayler
                </p>
              </div>
            </div>

            {/* Right Column: Paragraphs & Mobile JOIN US CTA */}
            <div className="flex flex-col justify-between gap-[20px] md:gap-6 pt-[25px] md:pt-0 font-['Manrope'] font-normal text-[12px] md:text-[14px] leading-[18.6px] md:leading-[150%] text-[#AAAAAA] md:text-[#AEAEAE]">
              <p className="m-0">
                Greed has an excellent publicist. It calls depletion “growth,” disposability “convenience,” and someone else’s environmental bill “profit.”
              </p>
              <p className="hidden md:block m-0">
                At WAE, we challenge the logic that legitimises the commodification of nature and engineer a better way. We use science, technology and independent thinking to make wasteful conventions obsolete, beginning with how water is treated, consumed and reused.
              </p>
              <p className="m-0">
                We seek minds that challenge accepted answers and hands capable of building better ones.
                <span className="hidden md:inline">
                  {" "}If your ambition extends beyond climbing the established order to changing how it works, chose a place where your potential has as much room as your ambition .
                </span>
              </p>

              <div className="pt-[8px] md:hidden">
                <Link
                  href="/join-wae"
                  className="inline-flex items-center justify-center gap-[10px] w-[91px] h-[36px] border border-white text-white text-[10px] font-medium leading-[10px] uppercase"
                  style={{ fontFamily: "'Manrope', sans-serif" }}
                >
                  <span>JOIN US</span>
                  <Image
                    src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                    alt="join us arrow"
                    width={10}
                    height={10}
                    className="brightness-0 invert"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT SECTION ── */}
      <section
        className="bg-black text-white px-[6.1vw] pt-[16.53vw] pb-[21.11vw] md:px-[7.5vw] md:py-[123px] border-t border-[#FFFFFF4D]"
      >
        <div className="w-full">
          <ContactSectionDark
            titleStyle={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "50px",
              lineHeight: "100%",
              letterSpacing: "0%",
            }}
          />
        </div>
      </section>

      {/* ── FOOTER ── */}
      <Footer />

      {/* INLINE CSS for hover and arrow animations */}
      <style jsx>{`
        /* Custom filter for #004063 blue color - global selector to bypass styled-jsx scoping on Image tag */
        :global(.filter-wae-blue) {
          filter: invert(16%) sepia(93%) saturate(1599%) hue-rotate(180deg) brightness(96%) contrast(105%) !important;
        }

        .c--anim-btn {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .text-container {
          height: 12px;
          overflow: hidden;
        }
        .c-anim-btn {
          display: block;
          margin-top: 0;
          transition: margin-top 0.5s;
        }
        .c--anim-btn:hover .c-anim-btn {
          margin-top: -12px;
        }
        .menu-arrow {
          display: inline-block;
          opacity: 0;
          transform: translateX(-10px);
          transition: transform 0.5s ease, opacity 0.5s ease;
        }
        .c--anim-btn:hover .menu-arrow {
          transform: translateX(0);
          opacity: 1;
        }
        .blueprint-arrow {
          transform: rotate(-45deg) translateX(-10px);
        }
        .c--anim-btn:hover .blueprint-arrow {
          transform: rotate(-45deg) translateX(0);
          opacity: 1;
        }

        /* Marquee Animations */
        @keyframes marqueeScrollLeft {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marqueeScrollRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marqueeScrollLeft 60s linear infinite;
          will-change: transform;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marqueeScrollRight 60s linear infinite;
          will-change: transform;
        }
        .animate-marquee-left:hover,
        .animate-marquee-right:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Solutions "Know More" Modal Popup */}
      <AnimatePresence>
        {solutionsModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSolutionsModalOpen(false)}
            className="fixed inset-0 z-[100] bg-black/75 flex items-center justify-center px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-fit max-w-[min(92vw,780px)] bg-[#094063] p-6 sm:p-10 md:p-12 shadow-[0_12px_48px_rgba(0,0,0,0.5)]"
            >
              {/* Top-right Close Cross */}
              <button
                type="button"
                onClick={() => setSolutionsModalOpen(false)}
                aria-label="Close popup"
                className="absolute top-5 right-5 text-white hover:opacity-75 transition-opacity p-1 cursor-pointer focus:outline-none"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 2L14 14M2 14L14 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>

              <div className="flex items-start gap-5 md:gap-7">
                {/* Left Info Icon Badge */}
                <div className="w-[36px] h-[36px] md:w-[40px] md:h-[40px] rounded-full bg-[#1D668F] flex items-center justify-center shrink-0 mt-0.5">
                  <Image
                    src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/7e9a75c2-ffd4-400a-08c0-a54aac4a4200/public"
                    alt="Status Quo Info"
                    width={24}
                    height={24}
                    className="w-[22px] h-[22px] md:w-[24px] md:h-[24px] object-contain"
                  />
                </div>

                {/* Right Text Column */}
                <div className="flex-1 min-w-0 pr-10 md:pr-6">
                  <div className="w-fit max-w-full">
                    <h3
                      style={{
                        fontFamily: "'Inter Tight', sans-serif",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: "clamp(22px, 2.08vw, 30px)",
                        lineHeight: "105%",
                        letterSpacing: "0%",
                        verticalAlign: "middle",
                        color: "#FFFFFF",
                        margin: 0,
                      }}
                    >
                      We’re here to disrupt the status quo !
                    </h3>

                    <div className="h-[clamp(22px,2.5vw,36px)]" />

                    <p
                      className="w-0 min-w-full"
                      style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: "clamp(14px, 1.11vw, 16px)",
                        lineHeight: "130%",
                        letterSpacing: "0%",
                        verticalAlign: "middle",
                        color: "#AEAEAE",
                        margin: 0,
                      }}
                    >
                      Our new website traces the origins of WAE’s water activism. We began by challenging how water is treated, delivered and consumed. We’re continuously engineering better ways to do all three. Feel free to look around while we put the finishing touches on new features and content.
                    </p>
                  </div>

                  <div className="mt-6 md:mt-7">
                    <button
                      type="button"
                      onClick={() => setSolutionsModalOpen(false)}
                      style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontWeight: 500,
                        fontStyle: "normal",
                        fontSize: "clamp(14px, 1.11vw, 16px)",
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        verticalAlign: "middle",
                        color: "#FFFFFF",
                      }}
                      className="hover:underline underline-offset-4 transition-all cursor-pointer p-0 bg-transparent border-0 focus:outline-none"
                    >
                      Continue browsing...
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Styles */}
      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </main>
  )
}
