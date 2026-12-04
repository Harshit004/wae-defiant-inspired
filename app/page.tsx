"use client"

import type { FC } from "react"
import React, { useEffect, useState, useRef, useCallback } from "react"
import Image from "next/image"
import { motion, AnimatePresence, animate, useInView } from "framer-motion"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import StatusQuoPopup from "@/components/StatusQuoPopup"
import { BLOGS } from "@/data/blogs"
import ContactSectionDark from "@/components/contact-section-dark"

// ── DATA & CONSTANTS ──

const defaultHomepageBlogs = Object.values(BLOGS)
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
  const [count, setCount] = useState(0)
  const nodeRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!trigger) return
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
    image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/4deb62dc-41a4-4381-4b4e-a4a3eb9c9200/public",
    href: "/portfolio",
  },
  {
    id: "water-treatment",
    number: "02",
    title: "Water Treatment\n& Process Water",
    image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/f41f4550-1462-4c80-91f3-6e6de1851a00/public",
    href: "/portfolio",
  },
  {
    id: "membrane-separation",
    number: "03",
    title: "Membrane\n& Separation Technologies",
    image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/27964100-32be-4cd5-9057-7d7768bc7800/public",
    href: "/portfolio",
  },
  {
    id: "heat-pump",
    number: "04",
    title: "Heat-Pump\nWater Heating Systems",
    image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/c73b388f-832c-43d4-2175-dd83d06e4600/public",
    href: "/portfolio",
  },
  {
    id: "turnkey-glass-bottling",
    number: "05",
    title: "Turnkey Glass Bottling Plants\nFor Hospitality - Primus",
    image: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/af5aaabb-4d16-4beb-6395-524dc36d0a00/public",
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

export default function Home() {
  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0)
  const [autoScrollStopped, setAutoScrollStopped] = useState(false)
  const [solutionsModalOpen, setSolutionsModalOpen] = useState(false)
  const heroTouchStartX = useRef<number | null>(null)

  useEffect(() => {
    if (autoScrollStopped) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [autoScrollStopped])

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
  }, [])

  const prevSlide = useCallback(() => {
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
    heroTouchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (heroTouchStartX.current === null) return
    const touchEndX = e.changedTouches[0].clientX
    const diff = heroTouchStartX.current - touchEndX
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide()
      else prevSlide()
    }
    heroTouchStartX.current = null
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
  const productMobileScrollRef = useRef<HTMLDivElement>(null)
  const [productCanScrollLeft, setProductCanScrollLeft] = useState(false)
  const [productCanScrollRight, setProductCanScrollRight] = useState(true)
  const [productMobileActiveIndex, setProductMobileActiveIndex] = useState(0)
  const [productDescExpanded, setProductDescExpanded] = useState(false)

  const checkProductScroll = useCallback(() => {
    if (!productScrollRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = productScrollRef.current
    setProductCanScrollLeft(scrollLeft > 10)
    setProductCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10)
  }, [])

  const handleProductMobileScroll = useCallback(() => {
    if (!productMobileScrollRef.current) return
    const { scrollLeft } = productMobileScrollRef.current
    const idx = Math.round(scrollLeft / 325)
    setProductMobileActiveIndex(Math.min(Math.max(idx, 0), figmaProducts.length - 1))
  }, [])

  const handleProductScrollNav = (direction: "left" | "right") => {
    if (!productScrollRef.current) return
    const scrollAmount = 343
    productScrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    })
    setTimeout(checkProductScroll, 350)
  }

  // Solution Carousel State & Navigation
  const solutionScrollRef = useRef<HTMLDivElement>(null)
  const solutionMobileScrollRef = useRef<HTMLDivElement>(null)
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
  }, [])

  const handleSolutionMobileScroll = useCallback(() => {
    if (!solutionMobileScrollRef.current) return
    const { scrollLeft } = solutionMobileScrollRef.current
    const idx = Math.round(scrollLeft / 324)
    setSolutionMobileActiveIndex(Math.min(Math.max(idx, 0), figmaSolutions.length - 1))
  }, [])

  const handleSolutionScrollNav = (direction: "left" | "right") => {
    if (!solutionScrollRef.current) return
    const scrollAmount = 440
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

  // Dynamic Blogs & News
  interface HomepageBlog {
    id: string
    title: string
    description: string
    heroImage: string
    category: string
    readTime: string
  }
  const [homepageBlogs, setHomepageBlogs] = useState<HomepageBlog[]>(defaultHomepageBlogs)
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
        className="w-full relative h-[100svh] md:h-auto md:min-h-[100svh] md:aspect-[1440/872] flex flex-col overflow-clip"
        style={{
          backgroundColor: currentSlide === 0 ? "#0D0D0D" : "#000000",
          transition: "background-color 0.5s ease",
          overflow: "clip",
        }}
      >
        {/* Banner Viewport */}
        <div className="absolute inset-0 w-full h-full">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentSlide}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute inset-0 w-full h-full"
              style={{
                backgroundColor: currentSlide === 0 ? "#0D0D0D" : "#000000",
              }}
            >
              {currentSlide === 0 ? (
                <>
                  {/* Mobile Background */}
                  <div className="md:hidden absolute top-[107px] bottom-0 left-0 right-0 w-full opacity-40">
                    <Image
                      src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531d62fc-56b7-4172-cc36-79a46cada200/public"
                      alt="Landing Hero Banner"
                      fill
                      priority
                      unoptimized
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Desktop Background */}
                  <div className="hidden md:block absolute top-[130px] left-0 right-0 w-full aspect-[1440/691] opacity-95">
                    <Image
                      src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/5de3d44a-e3d5-415c-eed0-41108c90c900/public"
                      alt="Landing Hero Banner"
                      fill
                      priority
                      unoptimized
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Hero Content Text */}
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
                      </div>
                    </div>

                    {/* Mobile divider at the bottom of the hero section */}
                    <div className="md:hidden absolute bottom-0 left-0 right-0 border-b border-[#FFFFFF4D] z-[5]" />
                  </div>
                </>
              ) : (
                <div className="relative w-full h-full bg-black">
                  {/* Background image spans full screen width & natural 1440:872 height without bottom cropping */}
                  {HERO_SLIDES[currentSlide].id === 4 ? (
                    <>
                      <Image
                        src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/655ee930-e64c-4344-6bad-600f54bb4e00/public"
                        alt={HERO_SLIDES[currentSlide].headline?.replace(/\n/g, " ") || "Blugrids"}
                        fill
                        priority
                        unoptimized
                        className="md:hidden object-cover object-center"
                      />
                      <Image
                        src={HERO_SLIDES[currentSlide].image!}
                        alt={HERO_SLIDES[currentSlide].headline?.replace(/\n/g, " ") || "Blugrids"}
                        fill
                        priority
                        unoptimized
                        className="hidden md:block object-cover object-center"
                      />
                    </>
                  ) : (
                    <Image
                      src={HERO_SLIDES[currentSlide].image!}
                      alt={HERO_SLIDES[currentSlide].headline?.replace(/\n/g, " ") || `Hero Banner ${currentSlide + 1}`}
                      fill
                      priority
                      unoptimized
                      className="object-cover object-center"
                    />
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

                  {/* Mobile Slide Content (Figma 13571:3413 / 3705 / 3508 / 3603) */}
                  <div className="md:hidden absolute inset-0 w-full h-full z-[3] pointer-events-none">
                    <div className="px-[24px] w-full pt-[min(22svh,190px)]">
                      <div
                        className={`flex flex-col gap-[22px] ${
                          HERO_SLIDES[currentSlide].id === 4 ? "max-w-[345px]" : "max-w-[316px]"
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
                            className="flex flex-col gap-[16px]"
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
                    </div>

                    {/* Slide 2 Bottom Definition (y: 678 / bottom: 72px) */}
                    {HERO_SLIDES[currentSlide].id === 2 && HERO_SLIDES[currentSlide].definition && (
                      <div
                        className="absolute left-[28px] bottom-[clamp(48px,8.4svh,72px)] max-w-[288px]"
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

                    {/* Slide 3 Bottom Copy (y: 773 / bottom: 43px) */}
                    {HERO_SLIDES[currentSlide].id === 3 && (
                      <div
                        className="absolute left-[24px] bottom-[clamp(40px,5svh,46px)] max-w-[239px]"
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

                    {/* Mobile divider at the bottom of the hero section */}
                    <div className="absolute bottom-0 left-0 right-0 border-b border-[#FFFFFF4D] z-[5]" />
                  </div>

                  {/* Desktop Slide Content & Legend positioned statically within hero */}
                  <div
                    className={`hidden md:flex absolute inset-0 w-full h-full z-[3] pointer-events-none flex-col justify-start pb-[clamp(56px,6.5svh,76px)] ${HERO_SLIDES[currentSlide].id === 2
                      ? "md:pt-[clamp(165px,18.4vw,295px)]"
                      : HERO_SLIDES[currentSlide].id === 3
                        ? "md:pt-[clamp(150px,16.74vw,270px)]"
                        : "md:pt-[clamp(170px,20.42vw,320px)]"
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
                                : "mt-[22px] md:mt-[clamp(14px,min(1.53vw,2.2svh),22px)] text-[16px] md:text-[clamp(15px,min(1.67vw,2.8svh),26px)] leading-[115%]"
                              }`}
                            style={{
                              fontFamily: "'Inter Tight', sans-serif",
                              fontWeight: HERO_SLIDES[currentSlide].id === 3 ? 500 : 400,
                              fontStyle: "normal",
                              letterSpacing: "0%",
                              verticalAlign: "middle",
                              color:
                                HERO_SLIDES[currentSlide].id === 3
                                  ? "#C1C1C1"
                                  : "#C1C1C1",
                              marginBottom: 0,
                            }}
                          >
                            {HERO_SLIDES[currentSlide].subhead}
                          </p>
                        )}

                        {HERO_SLIDES[currentSlide].highlight && (
                          <p
                            className="whitespace-pre-line mt-[clamp(16px,min(1.94vw,3svh),28px)]"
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
                          <div className="mt-[clamp(24px,min(5.07vw,7svh),73px)] max-w-[clamp(280px,34vw,480px)]">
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
                          <div className="mt-[clamp(32px,min(8.68vw,11svh),125px)] max-w-[clamp(260px,28vw,380px)]">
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
                                className="mt-3"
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
                      </div>
                    </div>

                    {/* Mobile divider at the bottom of the hero section */}
                    <div className="md:hidden absolute bottom-0 left-0 right-0 border-b border-[#FFFFFF4D] z-[5]" />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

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

              <div className="flex items-center gap-[3px] md:gap-2 pointer-events-auto">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-[4.65px] md:h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === currentSlide
                      ? "w-[12.8px] md:w-10 bg-[#D9D9D9] md:bg-white"
                      : "w-[4.65px] md:w-2.5 bg-[#5A5A5A] md:bg-white/30 hover:bg-white/60"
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

      {/* ── PRODUCT SECTION (MOBILE - FIGMA NODE 13571:3104) ── */}
      <section className="md:hidden bg-[#0F0F0F] text-white pt-[50px] pb-[32px] overflow-hidden">
        <div className="px-[24px]">
          <div className="flex items-start justify-between gap-4">
            <div className="max-w-[203px]">
              <h3
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "115%",
                  color: "#FFFFFF",
                }}
              >
                Product
              </h3>
              <div className="h-[26px]" />
              <h2
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 500,
                  fontSize: "28px",
                  lineHeight: "115%",
                  color: "#FFFFFF",
                }}
              >
                Water
                <br />
                Engineered at the Point of Use.
              </h2>
            </div>

            <div className="pt-[47px] flex-shrink-0">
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

          <div className="mt-[62px]">
            <p
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 400,
                fontSize: "12px",
                lineHeight: "20.15px",
                color: "#AEAEAE",
              }}
            >
              WAE&apos;s portfolio brings together in-situ purification, water conditioning, thermal management, carbonation and hygienic dispensing to deliver application-specific potable water—
              <strong className="font-bold text-[#AEAEAE]">mineralised or alkaline – Still or sparkling</strong>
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
            </p>
          </div>
        </div>

        {/* Mobile Product Horizontal Carousel */}
        <div
          ref={productMobileScrollRef}
          onScroll={handleProductMobileScroll}
          className="mt-[42px] w-full flex gap-[10px] overflow-x-auto hide-scrollbar snap-x snap-mandatory px-[24px] scroll-pl-[24px]"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {figmaProducts.map((prod) => {
            const cardInner = (
              <div className="group flex flex-col w-[315px] flex-shrink-0 snap-start">
                <div className="relative w-[315px] h-[430px] bg-[#0B141E] overflow-hidden flex items-center justify-center border border-white/5">
                  <Image
                    src={prod.image}
                    alt={`${prod.category} - ${prod.name}`}
                    fill
                    unoptimized
                    className="object-cover z-0"
                  />
                  {/* Overlay #000000B2 (disappears on hover) */}
                  <div className="absolute inset-0 bg-[#000000B2] pointer-events-none z-10 transition-opacity duration-300 group-hover:opacity-0" />
                </div>
                <div className="pt-[18px]">
                  <p
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontSize: "12px",
                      lineHeight: "19.5px",
                      color: "#AAAAAA",
                    }}
                  >
                    <span className="font-semibold uppercase text-white">{prod.category}</span>{" "}
                    — <span className="capitalize">{prod.name}</span>
                  </p>
                </div>
              </div>
            )

            return prod.href ? (
              <Link key={prod.id} href={prod.href} className="contents">
                {cardInner}
              </Link>
            ) : (
              <div key={prod.id} className="contents">
                {cardInner}
              </div>
            )
          })}
        </div>

        {/* Mobile Product Navigation & Pagination (Figma #13571:3289) */}
        <div className="mt-[22px] px-[24px] flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              productMobileScrollRef.current?.scrollBy({ left: -325, behavior: "smooth" })
            }}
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
            onClick={() => {
              productMobileScrollRef.current?.scrollBy({ left: 325, behavior: "smooth" })
            }}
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
      </section>

      {/* ── PRODUCT SECTION (FIGMA NODE 12767:11081 / FRAME 1000008542) ── */}
      <section className="hidden md:block bg-[#0F0F0F] text-white border-b border-[#FFFFFF33] pt-[112px] pb-[79px] overflow-hidden">
        {/* Header Content inside Page Container */}
        <div className={containerClass}>
          {/* Eyebrow */}
          <h3
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 400,
              fontSize: "24px",
              lineHeight: "115%",
              letterSpacing: "0%",
              verticalAlign: "middle",
              color: "#FFFFFF",
            }}
          >
            Product
          </h3>

          <div style={{ height: "32px" }} />

          {/* Top row: Left & Right Sections aligned from "Water" */}
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-16 mb-[clamp(56px,6.39vw,92px)]">
            {/* Left Section */}
            <div className="max-w-[700px]">
              <h2
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: "40px",
                  fontWeight: 400,
                  fontStyle: "normal",
                  lineHeight: "105%",
                  letterSpacing: "0%",
                  verticalAlign: "middle",
                  color: "#FFFFFF",
                }}
              >
                Water
                <br />
                Engineered at the Point of Use.
              </h2>

              <div style={{ height: "58px" }} />

              <div>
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

            {/* Right Section */}
            <div className="w-full lg:w-[clamp(360px,34vw,560px)]">
              <p
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "14px",
                  lineHeight: "130%",
                  letterSpacing: "0px",
                  verticalAlign: "middle",
                  color: "#AEAEAE",
                }}
              >
                WAE’s portfolio brings together in-situ purification, water conditioning, thermal management, carbonation and hygienic dispensing to deliver application-specific potable water—<span style={{ fontWeight: 400 }}>mineralised or alkaline – Still or sparkling</span>—in conformity with <span style={{ fontWeight: 400 }}>BIS IS 10500 standards</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Product Carousel Row (339x506 clamped at 1440, scales smoothly on all desktops, overlay #000000B2) */}
        <div
          ref={productScrollRef}
          className="w-full flex gap-4 sm:gap-6 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory pt-2 pl-[6.1vw] md:pl-[7.5vw] pr-[6.1vw] md:pr-[7.5vw] scroll-pl-[6.1vw] md:scroll-pl-[7.5vw]"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {figmaProducts.map((prod) => {
            const cardInner = (
              <div className="flex flex-col">
                {/* Image container: 339:506 aspect ratio scaled fluidly with #000000B2 overlay */}
                <div className="relative w-[clamp(240px,23.54vw,420px)] aspect-[339/506] bg-[#0B141E] rounded-sm overflow-hidden flex items-center justify-center border border-white/5">
                  <Image
                    src={prod.image}
                    alt={`${prod.category} - ${prod.name}`}
                    fill
                    className="object-cover z-0"
                  />
                  {/* Overlay #000000B2 (completely disappears on hover) */}
                  <div
                    className="absolute inset-0 bg-[#000000B2] pointer-events-none z-10 transition-opacity duration-300 group-hover:opacity-0"
                  />
                </div>

                {/* Product Label */}
                <div className="mt-[22px]">
                  <h3
                    style={{
                      verticalAlign: "middle",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontWeight: 600,
                        fontStyle: "normal",
                        fontSize: "16px",
                        lineHeight: "110%",
                        letterSpacing: "0px",
                        verticalAlign: "middle",
                        textTransform: "uppercase",
                        color: "#FFFFFF",
                      }}
                    >
                      {prod.category}{" "}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: "16px",
                        lineHeight: "110%",
                        letterSpacing: "0px",
                        verticalAlign: "middle",
                        textTransform: "capitalize",
                        color: "#AEAEAE",
                      }}
                    >
                      - {prod.name}
                    </span>
                  </h3>
                </div>
              </div>
            )

            return prod.href ? (
              <Link
                key={prod.id}
                href={prod.href}
                className="group flex-shrink-0 w-[clamp(240px,23.54vw,420px)] snap-start block"
              >
                {cardInner}
              </Link>
            ) : (
              <div
                key={prod.id}
                aria-disabled="true"
                className="group flex-shrink-0 w-[clamp(240px,23.54vw,420px)] snap-start block cursor-default"
              >
                {cardInner}
              </div>
            )
          })}
        </div>

        {/* Navigation Buttons: 50px below the carousel */}
        <div className={containerClass}>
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

      {/* ── SOLUTIONS SECTION (MOBILE - FIGMA NODE 13571:3151) ── */}
      <section className="md:hidden bg-[#0F0F0F] text-white pt-[48px] pb-[48px] overflow-hidden">
        <div className="px-[24px]">
          <div className="flex items-start justify-between gap-4">
            <div className="max-w-[203px]">
              <span
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "115%",
                  color: "#FFFFFF",
                  display: "block",
                }}
              >
                Solution
              </span>
              <div className="h-[26px]" />
              <h2
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 500,
                  fontSize: "28px",
                  lineHeight: "115%",
                  color: "#FFFFFF",
                }}
              >
                Water
                <br />
                Engineered as one system.
              </h2>
            </div>

            <div className="pt-[47px] flex-shrink-0">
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

          <div className="mt-[62px]">
            <p
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 400,
                fontSize: "12px",
                lineHeight: "20.15px",
                color: "#AAAAAA",
              }}
            >
              WAE integrates water treatment, membrane separation, wastewater recovery, reuse and low-carbon thermal infrastructure within a unified engineering architecture.{" "}
              <strong className="font-bold text-[#AEAEAE]">
                From turnkey EPC and retrofit to digital monitoring, O&amp;M and Water-as-a-Service
              </strong>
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
            </p>
          </div>
        </div>

        {/* Mobile Solutions Horizontal Carousel */}
        <div
          ref={solutionMobileScrollRef}
          onScroll={handleSolutionMobileScroll}
          className="mt-[42px] w-full flex gap-[10px] overflow-x-auto hide-scrollbar snap-x snap-mandatory px-[24px] scroll-pl-[24px]"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {figmaSolutions.map((sol) => (
            <div
              key={sol.id}
              onClick={() => setSolutionsModalOpen(true)}
              className="relative w-[313.86px] h-[520px] flex-shrink-0 snap-start overflow-hidden cursor-pointer group border border-white/10"
            >
              <Image
                src={sol.image}
                alt={sol.title.replace(/\n/g, " ")}
                fill
                unoptimized
                className="object-cover"
              />
              {/* Pre-hover dark overlay #00000099 */}
              <div className="absolute inset-0 bg-[#00000099] pointer-events-none transition-opacity duration-300 group-hover:opacity-0" />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)",
                }}
              />
              <div className="absolute left-[24px] right-[24px] bottom-[26px] flex items-end justify-between gap-3">
                <h3
                  className="whitespace-pre-line text-white"
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 400,
                    fontSize: "19px",
                    lineHeight: "22.8px",
                  }}
                >
                  {sol.title}
                </h3>
                <span className="text-white text-[19px] font-bold leading-none">→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Solutions Navigation & Pagination (Figma #13571:3298) */}
        <div className="mt-[22px] px-[24px] flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              solutionMobileScrollRef.current?.scrollBy({ left: -324, behavior: "smooth" })
            }}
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
            onClick={() => {
              solutionMobileScrollRef.current?.scrollBy({ left: 324, behavior: "smooth" })
            }}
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
      </section>

      {/* ── SOLUTIONS SECTION (FIGMA NODE 12768:11338) ── */}
      <section className="hidden md:block bg-[#0F0F0F] text-white border-b border-[#FFFFFF33] py-[clamp(60px,7.5vw,108px)] overflow-hidden">
        <div className={containerClass}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[clamp(32px,3.33vw,64px)] items-start">
            {/* Left Column: Solution Manifesto & Navigation */}
            <div className="lg:col-span-5 flex flex-col justify-between self-stretch max-w-[clamp(360px,36vw,540px)]">
              <div>
                {/* Eyebrow */}
                <span
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "24px",
                    lineHeight: "115%",
                    color: "#FFFFFF",
                    marginBottom: "32px",
                  }}
                  className="font-normal block"
                >
                  Solution
                </span>

                {/* Heading */}
                <h2
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "40px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    lineHeight: "105%",
                    letterSpacing: "0%",
                    verticalAlign: "middle",
                    color: "#FFFFFF",
                    marginBottom: "58px",
                  }}
                >
                  Water
                  <br />
                  Engineered as One System.
                </h2>

                {/* Know More Button (Opens Solutions Popup) */}
                <div className="mb-8">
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

              {/* Bottom Block: Manifesto Text 58px above the nav arrows */}
              <div className="mt-8 lg:mt-0">
                {/* Description Copy */}
                <p
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: "14px",
                    lineHeight: "130%",
                    letterSpacing: "0px",
                    verticalAlign: "middle",
                    color: "#AEAEAE",
                  }}
                  className="mb-4"
                >
                  WAE integrates water treatment, membrane separation, wastewater recovery, reuse and low-carbon thermal infrastructure within a unified engineering architecture.{" "}
                  <span
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 700,
                      fontSize: "14px",
                      lineHeight: "130%",
                      letterSpacing: "0px",
                      verticalAlign: "middle",
                    }}
                  >
                    From turnkey EPC and retrofit to digital monitoring, O&amp;M and Water-as-a-Service
                  </span>
                  , our systems are engineered for higher recovery, lower resource intensity, lifecycle efficiency and measurable decarbonisation.
                </p>

                {/* 58px above the nav arrows */}
                <div style={{ height: "58px" }} />

                {/* Prev / Next circular controls */}
                <div className="flex items-center gap-3">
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

            {/* Right Column: High-Impact Solution Cards (428:690 ratio) - Starts at column, bleeds outside screen, ends with margin */}
            <div className="lg:col-span-7 -mr-[6.1vw] md:-mr-[7.5vw]">
              <div
                ref={solutionScrollRef}
                className="flex gap-6 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory pr-[6.1vw] md:pr-[7.5vw] scroll-pr-[6.1vw] md:scroll-pr-[7.5vw]"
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
                    className="group flex-shrink-0 w-[clamp(260px,29.72vw,520px)] aspect-[428/690] snap-start relative rounded-sm overflow-hidden block cursor-pointer"
                  >
                    {/* Background Photography */}
                    <Image
                      src={sol.image}
                      alt={sol.title}
                      fill
                      className="object-cover"
                    />

                    {/* Pre-hover dark overlay #00000099 */}
                    <div className="absolute inset-0 bg-[#00000099] pointer-events-none transition-opacity duration-300 group-hover:opacity-0" />

                    {/* Gradient Overlay subtly spreading from bottom to 93% of the top - disappears on hover */}
                    <div
                      className="absolute inset-x-0 bottom-0 h-[93%] pointer-events-none transition-opacity duration-300 group-hover:opacity-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
                      }}
                    />

                    {/* Card Content at bottom: Title and chevron-right arrow - disappears on hover */}
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex justify-between items-end z-10 transition-opacity duration-300 group-hover:opacity-0">
                      <h3
                        style={{
                          fontFamily: "'Inter Tight', sans-serif",
                          fontSize: "20px",
                          lineHeight: "125%",
                          fontWeight: 400,
                          fontStyle: "normal",
                          letterSpacing: "0%",
                          verticalAlign: "middle",
                          color: "#FFFFFF",
                          whiteSpace: "pre-line",
                        }}
                      >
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
        </div>
      </section>

      {/* ── SUSTAINABILITY SECTION ── */}
      <section className="bg-black text-white md:border-b-0">
        {/* Desktop Layout */}
        <div className="w-full hidden md:block border-b border-[#FFFFFF4D] pt-[108px] pb-[68px]" style={{ paddingLeft: "7.5vw", paddingRight: "7.5vw" }}>
          <div className="w-full">
            <h3
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "24px",
                lineHeight: "110%",
                letterSpacing: "0px",
                verticalAlign: "middle",
                color: "#FFFFFF",
              }}
            >
              Sustainability
            </h3>
            <div style={{ height: "32px" }} />
          </div>

          {/* Top Row: Heading on left, Quote on right */}
          <div className="flex justify-between items-stretch w-full gap-6 lg:gap-10">
            {/* Left Column - Heading & Subtitle */}
            <div style={{ width: "clamp(320px, 35vw, 490px)" }} className="relative flex flex-col flex-shrink-0">
              <h2
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "40px",
                  lineHeight: "110%",
                  letterSpacing: "0px",
                  verticalAlign: "middle",
                  color: "#FFFFFF",
                }}
              >
                Earth, Our Only<br />Shareholder
              </h2>
              <div style={{ height: "32px" }} />
              <p
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "14px",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  verticalAlign: "middle",
                  color: "#AEAEAE",
                }}
              >
                A ledger of people, planet, and profit and the <span ref={waterWordRef}>water</span> that connects them all.
              </p>
              <div style={{ height: "82px" }} />
            </div>

            {/* Right Column - Quote & Author */}
            <div style={{ maxWidth: "650px" }} className="flex flex-col justify-between flex-1 min-w-0">
              <div>
                <h3
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: "clamp(28px, 2.78vw, 40px)",
                    lineHeight: "105%",
                    letterSpacing: "0%",
                    verticalAlign: "middle",
                    color: "#AEAEAE",
                  }}
                >
                  <span className="whitespace-nowrap">“He who knows that <span style={{ color: "#FFFFFF" }}>enough is </span></span><br />
                  <span className="whitespace-nowrap"><span style={{ color: "#FFFFFF" }}>enough</span> will always have <span style={{ color: "#FFFFFF" }}>enough.</span> ”</span>
                </h3>

                <div style={{ height: "35px" }} />

                <div className="w-full flex justify-end">
                  <span
                    style={{
                      fontFamily: "'Inter Tight', sans-serif",
                      fontWeight: 500,
                      fontStyle: "normal",
                      fontSize: "16px",
                      lineHeight: "105%",
                      letterSpacing: "0%",
                      verticalAlign: "middle",
                      color: "#FFFFFF",
                    }}
                  >
                    - Lao Tzu
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Button & Earth Video on left aligned with Horizontal Line & Text Columns on right */}
          <div className="flex justify-between items-start w-full gap-6 lg:gap-10">
            {/* Left Column - Button & Earth Video */}
            <div style={{ width: "clamp(320px, 35vw, 490px)" }} className="w-full flex flex-col relative flex-shrink-0">
              <div className="relative z-20 flex items-start" style={{ height: "49px" }}>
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

              {/* Earth video (center aligned vertically with the word 'water' in subtext, strictly contained) */}
              <div ref={earthContainerRef} className="w-full relative z-0 overflow-hidden">
                <div
                  className="relative"
                  style={{
                    width: "clamp(294px, 28.58vw, 412px)",
                    height: "clamp(252px, 24.5vw, 353px)",
                    maxWidth: "100%",
                    marginLeft: `${earthMarginLeft}px`,
                    overflow: "hidden",
                    transform: "translateY(-5%) scaleX(-1)",
                  }}
                >
                  <div style={{ position: "relative", width: "100%", height: "100%" }}>
                    <iframe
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

            {/* Right Column - Horizontal Line & Two Text Columns + Statement (Bottom aligned 70px above video bottom) */}
            <div style={{ maxWidth: "650px" }} className="relative z-10 flex flex-col justify-between flex-1 min-w-0 self-stretch pb-[70px]">
              <div>
                <div style={{ height: "49px" }} className="flex flex-col justify-start">
                  {/* Horizontal line aligned with button top */}
                  <div className="w-full h-px bg-[#FFFFFF4D]" />
                </div>

                {/* Two sub-columns */}
                <div className="grid grid-cols-2 gap-8 lg:gap-12 relative z-10">
                  {/* Sub-column 1 */}
                  <div
                    className="relative z-10 flex flex-col space-y-4"
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 400,
                      fontStyle: "normal",
                      fontSize: "14px",
                      lineHeight: "140%",
                      letterSpacing: "0%",
                      verticalAlign: "middle",
                      color: "#AEAEAE",
                    }}
                  >
                    <p>
                      It does not attend AGMs. It signs no term sheets. It cannot vote against us. But before there were contracts, there was Earth. Before there were compliance frameworks, there was water. And before there were boards and balance sheets, there was a responsibility to protect what sustains life. For us, this recognition is not philosophical. It is operational.
                    </p>
                  </div>

                  {/* Sub-column 2 */}
                  <div
                    className="relative z-10 flex flex-col space-y-4"
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 400,
                      fontStyle: "normal",
                      fontSize: "14px",
                      lineHeight: "140%",
                      letterSpacing: "0%",
                      verticalAlign: "middle",
                      color: "#AEAEAE",
                    }}
                  >
                    <p>
                      Our manifesto begins with a simple, unwavering premise: The environment is not a stakeholder in our business. It is the context within which our business is allowed to exist. In this view, sustainability is not an initiative layered onto business strategy. It is the condition that determines whether that strategy is viable at all.
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer Statement: aligned with 30px above the video bottom */}
              <div className="mt-8 lg:mt-12">
                <p
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: "22px",
                    lineHeight: "120%",
                    letterSpacing: "0%",
                    verticalAlign: "middle",
                    color: "#AEAEAE",
                  }}
                >
                  This is our account of stewardship to the only shareholder that was always there - Earth.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="w-full md:hidden flex flex-col pt-[62px] pb-[76px] px-[24px] border-b border-[#2C2C2C]">
          <h3
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 500,
              fontSize: "14px",
              lineHeight: "14.3px",
              letterSpacing: "0.0186em",
              color: "#FFFFFF",
            }}
          >
            Sustainability
          </h3>
          <div className="h-[26px]" />
          <h2
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 400,
              fontSize: "28px",
              lineHeight: "36.4px",
              color: "#FFFFFF",
            }}
          >
            Earth, Our Only Shareholder
          </h2>
          <div className="h-[16px]" />
          <p
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontWeight: 400,
              fontSize: "12px",
              lineHeight: "20.15px",
              color: "#AAAAAA",
            }}
          >
            A ledger of people, planet, and profit and the water that connects them all.
          </p>

          {/* Earth Video */}
          <div className="w-full flex justify-center relative z-0 mt-[46px]">
            <div
              className="relative w-full"
              style={{
                maxWidth: "347px",
                aspectRatio: "347 / 297",
                overflow: "hidden",
                transform: "scaleX(-1)",
              }}
            >
              <div style={{ position: "relative", width: "100%", height: "100%" }}>
                <iframe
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

          {/* Quote */}
          <div className="mt-[38px]">
            <h3
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 400,
                fontSize: "28px",
                lineHeight: "33.48px",
                color: "#AAAAAA",
              }}
            >
              “He who knows that <span style={{ color: "#FFFFFF" }}>enough is enough</span> will always have enough.”
            </h3>

            <div className="w-full flex justify-end pt-[20px]">
              <span
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "15.12px",
                  letterSpacing: "-0.0554em",
                  color: "#FFFFFF",
                }}
              >
                — Lao Tzu
              </span>
            </div>
          </div>

          {/* Text paragraphs */}
          <div
            className="flex flex-col gap-[20px] mt-[38px]"
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontWeight: 400,
              fontSize: "12px",
              lineHeight: "18.6px",
              color: "#AAAAAA",
            }}
          >
            <p>
              It does not attend AGMs. It signs no term sheets. It cannot vote against us. But before there were contracts, there was Earth. Before there were compliance frameworks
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
            </p>
            <p
              style={{
                fontSize: "16px",
                lineHeight: "22px",
                color: "#AEAEAE",
              }}
            >
              This is our account of stewardship to the only shareholder that was always there - Earth.
            </p>
          </div>

          {/* Button */}
          <div className="flex mt-[28px]">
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
      </section>

      {/* ── SUSTAINABILITY IMPACT SECTION (EXACTLY AS HOMEPAGE) ── */}
      <section
        ref={impactRef}
        className="relative text-white w-full"
        style={{
          background: "linear-gradient(146.59deg, #004063 4.52%, #000000 49.04%)",
          overflow: "hidden",
        }}
      >
        {/* Desktop Background SVG with gradient mask for smooth blending */}
        <img
          src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/374f4710-d942-4059-e39c-b5fc24283700/public"
          alt=""
          className="hidden md:block absolute top-0 right-0 h-full w-auto opacity-70 object-cover object-right pointer-events-none select-none z-0"
          style={{
            WebkitMaskImage: "linear-gradient(to right, transparent, black 15%)",
            maskImage: "linear-gradient(to right, transparent, black 15%)",
          }}
        />

        {/* Mobile Background Gradient & Image (Figma 13571:2855 & 13571:2856) */}
        <div
          className="md:hidden absolute inset-0 pointer-events-none z-0"
          style={{
            background: "linear-gradient(145deg, rgba(0, 54, 80, 1) 0%, rgba(7, 20, 27, 1) 38%, rgba(0, 0, 0, 1) 72%)",
          }}
        />
        <div className="md:hidden absolute top-[176px] -left-[16px] w-[calc(100%+16px)] h-[505px] pointer-events-none select-none z-0 opacity-[0.22] overflow-hidden">
          <Image
            src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/5de3d44a-e3d5-415c-eed0-41108c90c900/public"
            alt=""
            fill
            unoptimized
            className="object-cover object-[32%_center]"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Desktop Layout */}
        <div
          className="w-full hidden md:block relative z-10"
          style={{ paddingTop: "124px", paddingBottom: "124px", paddingLeft: "7.5vw", paddingRight: "7.5vw" }}
        >
          <div className="flex flex-col justify-between h-full">
            <div className="max-w-[600px]">
              <h2
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 400,
                  fontSize: "40px",
                  lineHeight: "110%",
                  color: "#FFFFFF",
                }}
              >
                Impact
              </h2>
              <div style={{ height: "10px" }} />
              <p
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 400,
                  fontSize: "20px",
                  lineHeight: "110%",
                  color: "#FFFFFF",
                }}
              >
                Real numbers. Real results.
              </p>
              <div style={{ height: "32px" }} />
              <p
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "130%",
                  color: "#AEAEAE",
                  maxWidth: "32.91vw",
                }}
              >
                Measured outcomes that demonstrate how our systems reduce environmental footprint at scale.
              </p>
              <div style={{ height: "46px" }} />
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

            <div className="mt-[150px]">
              <div className="grid grid-cols-2" style={{ maxWidth: "45.55vw", maxHeight: "267px" }}>
                {/* Tonnes CO₂ emissions saved */}
                <div className="border-r border-white/20 p-8 pl-0">
                  <Counter value={1012120.45} suffix="+" trigger={isImpactInView} />
                  <p
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 400,
                      fontSize: "18px",
                      lineHeight: "100%",
                      color: "#AEAEAE",
                    }}
                  >
                    Tonnes CO₂ emissions saved
                  </p>
                </div>

                <div className="p-8"></div>

                {/* Million gallons of water saved */}
                <div className="border-r border-t border-white/20 p-8 pl-0">
                  <Counter value={12185.45} suffix="+" trigger={isImpactInView} />
                  <p
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 400,
                      fontSize: "18px",
                      lineHeight: "100%",
                      color: "#AEAEAE",
                    }}
                  >
                    Million gallons of water saved
                  </p>
                </div>

                {/* Tonnes plastic removed */}
                <div className="border-t border-white/20 p-8">
                  <Counter value={22253.65} suffix="+" trigger={isImpactInView} />
                  <p
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 400,
                      fontSize: "18px",
                      lineHeight: "100%",
                      color: "#AEAEAE",
                    }}
                  >
                    Tonnes plastic removed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="w-full md:hidden flex flex-col relative z-10 pt-[77px] pb-0 px-[25px] border-t border-[#2C2C2C]">
          <p
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 500,
              fontSize: "13px",
              lineHeight: "14.3px",
              letterSpacing: "0.02em",
              color: "#FFFFFF",
            }}
          >
            Impact
          </p>
          <div className="h-[16px]" />
          <h2
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 400,
              fontSize: "28px",
              lineHeight: "36.4px",
              color: "#FFFFFF",
            }}
          >
            Real numbers. Real results.
          </h2>
          <div className="h-[16px]" />
          <p
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontWeight: 400,
              fontSize: "12px",
              lineHeight: "20.15px",
              color: "#AAAAAA",
            }}
          >
            Measured outcomes that demonstrate how our systems reduce environmental footprint at scale.
          </p>
          <div className="mt-[28px]">
            <Link href="/sustainability" className="contents">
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

          {/* Stacked 1-col stats */}
          <div className="flex flex-col w-full mt-[60px]">
            <div className="h-[125px] border-b-[0.8px] border-white/25 flex flex-col justify-center">
              <Counter
                value={1012120.45}
                suffix="+"
                trigger={isImpactInView}
                style={{ fontSize: "34px", lineHeight: "34px", fontWeight: 700 }}
              />
              <p
                className="pt-[12px]"
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "21px",
                  color: "#AAAAAA",
                }}
              >
                Tonnes CO₂ Emissions Saved
              </p>
            </div>

            <div className="h-[125px] border-b-[0.8px] border-white/25 flex flex-col justify-center">
              <Counter
                value={12185.45}
                suffix="+"
                trigger={isImpactInView}
                style={{ fontSize: "34px", lineHeight: "34px", fontWeight: 700 }}
              />
              <p
                className="pt-[12px]"
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "21px",
                  color: "#AAAAAA",
                }}
              >
                Million gallons of Water Saved
              </p>
            </div>

            <div className="h-[125px] border-b-[0.8px] border-white/25 flex flex-col justify-center">
              <Counter
                value={22253.65}
                suffix="+"
                trigger={isImpactInView}
                style={{ fontSize: "34px", lineHeight: "34px", fontWeight: 700 }}
              />
              <p
                className="pt-[12px]"
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "21px",
                  color: "#AAAAAA",
                }}
              >
                Tonnes Plastic Removed
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="hidden md:block w-full bg-black">
        <div className="w-full h-px bg-white/20" />
      </div>

      {/* BLOGS SECTION */}
      {/* DESKTOP LAYOUT */}
      <section
        className="bg-black text-white hidden md:block"
        style={{
          paddingTop: '123px',
          paddingBottom: '123px',
          paddingLeft: '7.5vw',
          paddingRight: '7.5vw'
        }}
      >
        <div className="w-full">
          <div className="flex justify-between items-start w-full">
            <div className="flex-1">
              <h2 style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 400,
                fontSize: '40px',
                lineHeight: '110%',
                color: '#FFFFFF',
                marginBottom: '20px'
              }}>
                Perspectives
              </h2>
              <p style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '140%',
                color: '#AEAEAE',
                maxWidth: '450px',
                marginBottom: '60px'
              }}>
                WAE publishes perspectives on climate, water, and sustainability — because good water companies think beyond the tap.
              </p>
            </div>
            <div className="flex-shrink-0">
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

          <div className="grid grid-cols-3 gap-x-12">
            {blogsLoading ? (
              // Skeleton placeholders
              [0, 1, 2].map((i) => (
                <div key={i} className="border-l border-white/20 pl-8">
                  <div className="relative w-full aspect-square overflow-hidden mb-6 bg-white/5 animate-pulse" />
                  <div className="h-5 bg-white/5 animate-pulse mb-2 w-3/4" />
                  <div className="h-4 bg-white/5 animate-pulse mb-1 w-full" />
                  <div className="h-4 bg-white/5 animate-pulse mb-6 w-2/3" />
                  <div className="h-3 bg-white/5 animate-pulse w-24" />
                </div>
              ))
            ) : homepageBlogs.length > 0 ? (
              homepageBlogs.map((blog) => {
                const categorySlug = blog.category.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                const blogUrl = `/perspectives/${categorySlug}/${blog.id}`
                return (
                  <Link key={blog.id} href={blogUrl} className="contents">
                    <div className="group cursor-pointer border-l border-white/20 pl-8">
                      <div className="relative w-full aspect-square overflow-hidden mb-6">
                        {blog.heroImage ? (
                          <Image
                            src={blog.heroImage}
                            alt={blog.title}
                            fill
                            className="object-cover transition-all duration-700 grayscale group-hover:grayscale-0"
                          />
                        ) : (
                          <div className="w-full h-full bg-white/5 flex items-center justify-center">
                            <span style={{ color: '#AEAEAE', fontSize: '11px' }}>No Image</span>
                          </div>
                        )}
                      </div>
                      <div style={{ minHeight: '80px', marginBottom: '16px' }}>
                        <h3 style={{
                          fontFamily: "'Inter Tight', sans-serif",
                          fontWeight: 400,
                          fontSize: '18px',
                          lineHeight: '130%',
                          color: '#FFFFFF'
                        }}>
                          {blog.title}
                        </h3>
                      </div>
                      <p style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontWeight: 400,
                        fontSize: '12px',
                        lineHeight: '140%',
                        color: '#AEAEAE',
                        marginBottom: '32px'
                      }}>
                        {blog.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <span style={{
                          fontFamily: "'Inter Tight', sans-serif",
                          fontWeight: 400,
                          fontSize: '12px',
                          color: '#FFFFFF',
                          textDecoration: 'underline',
                          textUnderlineOffset: '4px'
                        }}>Read Article</span>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                )
              })
            ) : (
              // No featured blogs yet — subtle empty state
              <div className="col-span-3 py-16 text-center border-l border-white/20 pl-8">
                <p style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontSize: '13px',
                  color: '#AEAEAE'
                }}>
                  No blogs featured yet. Select up to 3 in the CMS to display them here.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MOBILE LAYOUT */}
      <section className="bg-[#010101] text-white md:hidden py-[62px] overflow-hidden">
        <div className="px-[24px]">
          <h2
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 400,
              fontSize: "28px",
              lineHeight: "36.4px",
              color: "#FFFFFF",
            }}
          >
            Perspectives
          </h2>

          <div className="h-[16px]" />

          <p
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontWeight: 400,
              fontSize: "12px",
              lineHeight: "20.15px",
              color: "#AAAAAA",
            }}
          >
            WAE publishes perspectives on climate, water, and sustainability — because good water companies think beyond the tap.
          </p>
        </div>

        <div className="h-[56px]" />

        <div
          className="w-full flex gap-[10px] overflow-x-auto hide-scrollbar snap-x snap-mandatory px-[24px] scroll-pl-[24px]"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {blogsLoading ? (
            [0, 1, 2].map((i) => (
              <div key={i} className="w-[330px] flex-shrink-0 border-r border-[#333333] pr-[14px]">
                <div className="relative w-full h-[245px] overflow-hidden mb-5 bg-white/5 animate-pulse" />
                <div className="h-5 bg-white/5 animate-pulse mb-2 w-3/4" />
                <div className="h-4 bg-white/5 animate-pulse mb-1 w-full" />
              </div>
            ))
          ) : homepageBlogs.length > 0 ? (
            homepageBlogs.map((blog) => {
              const categorySlug = blog.category.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
              const blogUrl = `/perspectives/${categorySlug}/${blog.id}`
              return (
                <div
                  key={blog.id}
                  className="w-[330px] min-h-[455px] flex-shrink-0 snap-start border-r-[0.8px] border-[#333333] last:border-r-0 pr-[14px] last:pr-0 flex flex-col justify-between"
                >
                  <Link href={blogUrl} className="contents">
                    <div className="group cursor-pointer flex flex-col h-full justify-between">
                      <div>
                        <div className="relative w-full h-[245px] overflow-hidden">
                          {blog.heroImage ? (
                            <Image
                              src={blog.heroImage}
                              alt={blog.title}
                              fill
                              className="object-cover transition-all duration-700 grayscale group-hover:grayscale-0"
                            />
                          ) : (
                            <div className="w-full h-full bg-white/5 flex items-center justify-center">
                              <span style={{ color: "#AEAEAE", fontSize: "11px" }}>No Image</span>
                            </div>
                          )}
                        </div>

                        <h3
                          className="pt-[22px]"
                          style={{
                            fontFamily: "'Inter Tight', sans-serif",
                            fontWeight: 400,
                            fontSize: "18px",
                            lineHeight: "23.4px",
                            color: "#FFFFFF",
                          }}
                        >
                          {blog.title}
                        </h3>

                        <p
                          className="pt-[15px]"
                          style={{
                            fontFamily: "'Manrope', sans-serif",
                            fontWeight: 400,
                            fontSize: "12px",
                            lineHeight: "18px",
                            color: "#AAAAAA",
                          }}
                        >
                          {blog.description}
                        </p>
                      </div>

                      <div className="pt-[30px]">
                        <span
                          className="inline-block underline underline-offset-[3px] decoration-1"
                          style={{
                            fontFamily: "'Manrope', sans-serif",
                            fontWeight: 400,
                            fontSize: "12px",
                            lineHeight: "18px",
                            color: "#FFFFFF",
                            textDecorationSkipInk: "auto",
                          }}
                        >
                          Read Article
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              )
            })
          ) : (
            <div className="py-8 text-center w-full">
              <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: "12px", color: "#AEAEAE" }}>
                No blogs featured yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* MEDIA & UPDATES SECTION */}
      <section
        className="bg-black text-white hidden md:block"
        style={{
          paddingBottom: '123px',
          paddingLeft: '7.5vw',
          paddingRight: '7.5vw',
          borderTop: '1px solid #FFFFFF4D'
        }}
      >
        <div className="w-full">
          <div style={{ height: '123px' }} />
          <h3
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 400,
              fontStyle: 'normal',
              fontSize: '24px',
              lineHeight: '110%',
              letterSpacing: '0px',
              verticalAlign: 'middle',
              color: '#FFFFFF'
            }}
          >
            Mentioned
          </h3>
          <div style={{ height: '26px' }} />
          <div className="flex justify-between items-start w-full">
            <h2 style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 400,
              fontSize: '40px',
              lineHeight: '110%',
              color: '#FFFFFF',
              marginBottom: '80px',
              maxWidth: '800px'
            }}>
              Stay informed with our latest media coverage and announcements
            </h2>
            <div className="flex-shrink-0">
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

          <div className="grid grid-cols-12 gap-8">
            {/* Main News Column */}
            <div className="col-span-4 group cursor-pointer">
              {homepageNews[0] ? (
                <Link href={homepageNews[0].link} className="block">
                  <div className="relative w-full aspect-[1.8/1] overflow-hidden mb-6">
                    <Image
                      src={homepageNews[0].imageUrl}
                      alt={homepageNews[0].title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 400,
                    fontSize: '18px',
                    lineHeight: '130%',
                    color: '#FFFFFF',
                    marginBottom: '18px'
                  }}>
                    {homepageNews[0].title}
                  </h3>
                  <p style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '130%',
                    color: '#AEAEAE'
                  }}>
                    {homepageNews[0].description}
                  </p>
                </Link>
              ) : (
                <div className="w-full aspect-[1.8/1] bg-white/5 animate-pulse rounded"></div>
              )}
            </div>

            {/* Middle News Column */}
            <div className="col-span-4 group cursor-pointer">
              {homepageNews[1] ? (
                <Link href={homepageNews[1].link} className="block">
                  <div className="relative w-full aspect-[1.8/1] overflow-hidden mb-6">
                    <Image
                      src={homepageNews[1].imageUrl}
                      alt={homepageNews[1].title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 400,
                    fontSize: '18px',
                    lineHeight: '130%',
                    color: '#FFFFFF',
                    marginBottom: '18px'
                  }}>
                    {homepageNews[1].title}
                  </h3>
                  <p style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '130%',
                    color: '#AEAEAE'
                  }}>
                    {homepageNews[1].description}
                  </p>
                </Link>
              ) : (
                <div className="w-full aspect-[1.8/1] bg-white/5 animate-pulse rounded"></div>
              )}
            </div>

            {/* Sidebar News Column */}
            <div className="col-span-4 flex flex-col gap-6 justify-between">
              {homepageNews.slice(2, 5).map((item, i) => (
                <Link href={item.link} key={item.id} className="flex gap-6 items-start group cursor-pointer">
                  <div className="relative w-[140px] aspect-[1.4/1] flex-shrink-0">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 style={{
                      fontFamily: "'Inter Tight', sans-serif",
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '130%',
                      color: '#FFFFFF'
                    }}>
                      {item.title}
                    </h4>
                    <p style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '140%',
                      color: '#AEAEAE'
                    }} className="line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
              {homepageNews.slice(2, 5).length === 0 && (
                <div className="w-full h-full bg-white/5 animate-pulse rounded"></div>
              )}
            </div>
          </div>
        </div>
      </section>


      {/* MOBILE MEDIA & UPDATES SECTION */}
      <section className="bg-black text-white md:hidden px-[24px] pt-[62px] pb-[64px] border-t border-[#2C2C2C] relative overflow-hidden">
        <p
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 500,
            fontSize: "13px",
            lineHeight: "14.3px",
            letterSpacing: "0.02em",
            color: "#FFFFFF",
          }}
        >
          Mentioned
        </p>

        <div className="h-[16px]" />

        <h2
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 400,
            fontSize: "28px",
            lineHeight: "36.4px",
            color: "#FFFFFF",
          }}
        >
          Stay informed with our latest media coverage and announcements
        </h2>

        <div className="flex flex-col gap-[34px] pt-[46px]">
          {homepageNews.slice(0, 3).map((item) => (
            <div key={item.id} className="w-full pb-[28px] border-b border-[#303030]">
              <Link href={item.link} className="block group cursor-pointer">
                <div className="relative w-full h-[198px] overflow-hidden">
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover transition-all duration-700 grayscale group-hover:grayscale-0"
                    />
                  ) : (
                    <div className="w-full h-full bg-white/5 flex items-center justify-center">
                      <span style={{ color: "#AEAEAE", fontSize: "11px" }}>No Image</span>
                    </div>
                  )}
                </div>

                <div className="pt-[16px] flex items-center justify-between gap-4">
                  <h3
                    className="line-clamp-1"
                    style={{
                      fontFamily: "'Inter Tight', sans-serif",
                      fontWeight: 400,
                      fontSize: "14px",
                      lineHeight: "22.95px",
                      color: "#FFFFFF",
                    }}
                  >
                    {item.title}
                  </h3>
                  <div className="relative w-3.5 h-3.5 flex-shrink-0">
                    <Image
                      src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/531927db-f544-4083-04ff-c05ab2bc2600/public"
                      alt="arrow"
                      width={14}
                      height={14}
                      className="brightness-0 invert"
                    />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom gradient fade + Explore more CTA (Figma #13697:4359) */}
        <div
          className="absolute inset-x-0 bottom-0 h-[209px] z-10 flex items-end justify-center pb-[28px] pointer-events-none"
          style={{
            background: "linear-gradient(0deg, rgba(15, 15, 15, 1) 1%, rgba(0, 0, 0, 1) 24%, rgba(0, 0, 0, 0) 100%)",
          }}
        >
          <div className="pointer-events-auto">
            <Link href="/news-and-updates" className="contents">
              <HoverButton theme="transparent-white">
                {() => <span>Explore more</span>}
              </HoverButton>
            </Link>
          </div>
        </div>
      </section>

      {/* ── THE TERRITORY AHEAD (MOBILE - FIGMA NODE 13571:3043) ── */}
      <section className="md:hidden bg-black text-white px-[24px] pt-[44px] pb-[62px]">
        <p
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 500,
            fontSize: "13px",
            lineHeight: "14.3px",
            letterSpacing: "0.02em",
            color: "#FFFFFF",
          }}
        >
          The Territory Ahead
        </p>

        <div className="mt-[40px]">
          <div
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 500,
              fontSize: "22px",
              lineHeight: "22.44px",
              letterSpacing: "-0.0764em",
              color: "#FFFFFF",
              paddingBottom: "12px",
            }}
          >
            Do/
          </div>
          <div
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 700,
              fontSize: "32px",
              lineHeight: "42.84px",
              color: "#767776",
            }}
          >
            Disrupt/Change
          </div>
          <div
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 700,
              fontSize: "32px",
              lineHeight: "42.84px",
              color: "#FFFFFF",
            }}
          >
            the status quo.
          </div>
          <div
            className="pt-[8px]"
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 500,
              fontSize: "16px",
              lineHeight: "24.48px",
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Or become it.
          </div>
        </div>

        <p
          className="pt-[25px]"
          style={{
            fontFamily: "'Manrope', sans-serif",
            fontWeight: 400,
            fontSize: "12px",
            lineHeight: "18px",
            color: "#AAAAAA",
          }}
        >
          — Mark Shayler
        </p>

        <div
          className="flex flex-col gap-[20px] pt-[25px]"
          style={{
            fontFamily: "'Manrope', sans-serif",
            fontWeight: 400,
            fontSize: "12px",
            lineHeight: "18.6px",
            color: "#AAAAAA",
          }}
        >
          <p>
            Greed has an excellent publicist. It calls depletion “growth,” disposability “convenience,” and someone else&apos;s environmental bill “profit.”
          </p>
          <p>
            We seek minds that challenge accepted answers and hands capable of building better ones.
          </p>
        </div>

        <div className="pt-[28px]">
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
      </section>

      {/* ── THE TERRITORY AHEAD ── */}
      <section className="hidden md:block bg-black text-white border-t border-b border-[#FFFFFF33] py-[112px]">
        <div className={containerClass}>
          <h3
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "24px",
              lineHeight: "110%",
              letterSpacing: "0px",
              verticalAlign: "middle",
              color: "#FFFFFF",
            }}
          >
            Reimagine Work
          </h3>

          <div style={{ height: "32px" }} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Heading and JOIN US CTA */}
            <div className="flex flex-col justify-start items-start">
              <h2
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "40px",
                  lineHeight: "110%",
                  letterSpacing: "0px",
                  verticalAlign: "middle",
                  color: "#FFFFFF",
                }}
              >
                The Territory
                <br />
                Ahead
              </h2>

              <div style={{ height: "58px" }} />

              <div>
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

            {/* Middle Column: Do / Disrupt/Change the status quo. Or become it. and --Mark Shayler */}
            <div className="flex flex-col justify-between">
              <div>
                <div
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 500,
                    fontSize: "clamp(20px, 1.8vw, 28px)",
                    lineHeight: "120%",
                    letterSpacing: "0%",
                    verticalAlign: "middle",
                    color: "#FFFFFF",
                  }}
                >
                  Do/
                </div>

                <div style={{ height: "16px" }} />

                <div
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 700,
                    fontSize: "clamp(24px, 2.78vw, 44px)",
                    lineHeight: "105%",
                    letterSpacing: "0%",
                    verticalAlign: "middle",
                    color: "#6E6E6E",
                  }}
                >
                  Disrupt/Change
                </div>

                <div style={{ height: "6px" }} />

                <div
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 700,
                    fontSize: "clamp(24px, 2.78vw, 44px)",
                    lineHeight: "105%",
                    letterSpacing: "0%",
                    verticalAlign: "middle",
                    color: "#FFFFFF",
                  }}
                >
                  the status quo.
                </div>

                <div style={{ height: "16px" }} />

                <div
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 500,
                    fontSize: "clamp(20px, 1.8vw, 28px)",
                    lineHeight: "120%",
                    letterSpacing: "0%",
                    verticalAlign: "middle",
                    color: "#FFFFFF",
                  }}
                >
                  Or become it.
                </div>
              </div>

              <div className="mt-[68px]">
                <p
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 400,
                    fontSize: "14px",
                    lineHeight: "120%",
                    letterSpacing: "0%",
                    verticalAlign: "middle",
                    color: "#AEAEAE",
                  }}
                >
                  - Mark Shayler
                </p>
              </div>
            </div>

            {/* Right Column: 3 Paragraphs of Manifest */}
            <div className="flex flex-col justify-between gap-6">
              <p
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "150%",
                  letterSpacing: "0%",
                  verticalAlign: "middle",
                  color: "#AEAEAE",
                }}
              >
                Greed has an excellent publicist. It calls depletion “growth,” disposability “convenience,” and someone else’s environmental bill “profit.”
              </p>
              <p
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "150%",
                  letterSpacing: "0%",
                  verticalAlign: "middle",
                  color: "#AEAEAE",
                }}
              >
                At WAE, we challenge the logic that legitimises the commodification of nature and engineer a better way. We use science, technology and independent thinking to make wasteful conventions obsolete, beginning with how water is treated, consumed and reused.
              </p>
              <p
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "150%",
                  letterSpacing: "0%",
                  verticalAlign: "middle",
                  color: "#AEAEAE",
                }}
              >
                We seek minds that challenge accepted answers and hands capable of building better ones. If your ambition extends beyond climbing the established order to changing how it works, chose a place where your potential has as much room as your ambition .
              </p>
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
