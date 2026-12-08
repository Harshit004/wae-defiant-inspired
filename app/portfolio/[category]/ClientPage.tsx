"use client"

import type { FC } from "react"
import type React from "react"
import { useEffect, useState, useRef } from "react"
import Image from "next/image"
import { motion, animate, useInView } from "framer-motion"
import Footer from "@/components/footer"
import Link from "next/link"
import ConnectWithUs from "@/components/connect-with-us"
import ContactSectionDark from "@/components/contact-section-dark"
import Header from "@/components/header"
import type { CategoryData } from "@/data/products"
import { getProductImageAlt } from "@/lib/product-utils"

// Shared container class for consistent margins and max-width
const containerClass = "mx-auto w-full max-w-[1440px] px-[7.5vw]"

/**
 * Animated counter component
 */
const Counter: FC<{ value: number; suffix?: string; trigger?: boolean }> = ({ value, suffix = "", trigger = true }) => {
    const [count, setCount] = useState(0);
    const nodeRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (!trigger) return;

        const node = nodeRef.current;
        if (!node) return;

        const controls = animate(0, value, {
            duration: 2,
            onUpdate(value) {
                setCount(value);
            },
        });

        return () => controls.stop();
    }, [value, trigger]);

    return (
        <h3
            ref={nodeRef}
            style={{
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 700,
                fontSize: '40px',
                lineHeight: '200%',
                color: '#FFFFFF',
                textTransform: 'uppercase'
            }}
        >
            {count.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            {suffix}
        </h3>
    );
};

/**
 * Reusable hover button component.
 */
interface HoverButtonProps {
    children: (hovered: boolean) => React.ReactNode;
    href?: string;
    theme?: "light" | "dark" | "transparent-white" | "transparent-white-black-hover";
}

const HoverButton: FC<HoverButtonProps> = ({ children, href, theme = "light" }) => {
    const [hovered, setHovered] = useState<boolean>(false);

    const buttonContent = (
        <button
            type="button"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="w-fit "
            style={{
                transition: 'background-color 0.65s ease, color 0.65s ease, border-color 0.65s ease',
                pointerEvents: "auto",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.55vw", padding: "10.5px 16px",
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 500,
                fontSize: "10px",
                lineHeight: "100%",
                textTransform: "none",
                backgroundColor:
                    theme === "transparent-white" ? (hovered ? "#fff" : "transparent") :
                        theme === "transparent-white-black-hover" ? (hovered ? "#fff" : "transparent") :
                            theme === "dark" ? "#000" : (hovered ? "#000" : "#fff"),
                border:
                    theme === "transparent-white" || theme === "transparent-white-black-hover" ? "1px solid #fff" :
                        theme === "dark" ? "1px solid #fff" : "1px solid #000",
                cursor: "pointer",
                color:
                    theme === "transparent-white" ? (hovered ? "#004063" : "#fff") :
                        theme === "transparent-white-black-hover" ? (hovered ? "#000" : "#fff") :
                            theme === "dark" ? "#fff" : (hovered ? "#fff" : "#000"),
            }}
        >
            {children(hovered)}
        </button>
    );

    // Use a simple anchor tag if it's an internal page link, Link component for Next.js routes
    return href ? (
        href.startsWith('#') ? (
            <a href={href} className="contents" style={{ textDecoration: 'none', color: 'inherit' }}>{buttonContent}</a>
        ) : (
            <Link href={href} className="contents">{buttonContent}</Link>
        )
    ) : buttonContent;
};


function ProductListingContent({ categoryData }: { categoryData: CategoryData }) {
    // State variables
    const currentCategory = categoryData
    const categoryId = currentCategory.id

    const [activeSection, setActiveSection] = useState(0)
    const [currentTime, setCurrentTime] = useState("")
    const [activeGovernanceCard, setActiveGovernanceCard] = useState(0)
    const [searchQuery, setSearchQuery] = useState("")
    const [activeFilter, setActiveFilter] = useState<string>("all")
    const [productSearchQuery, setProductSearchQuery] = useState("")
    const sectionRef = useRef<HTMLElement>(null)
    const isInView = useInView(sectionRef, { once: true, amount: 0.5 })

    // Refs and state for dynamic background image height
    const bgWrapperRef = useRef<HTMLDivElement>(null)
    const bluwaeDescRef = useRef<HTMLParagraphElement>(null)
    const [bgImageHeight, setBgImageHeight] = useState<number>(0)

    // State for controlling tagline visibility on scroll
    const [taglineVisible, setTaglineVisible] = useState(true)
    const prevScrollY = useRef(0)

    // Reset filter when category changes
    useEffect(() => {
        setActiveFilter("all")
    }, [categoryId])

    const filteredProducts = currentCategory.products.filter(p => {
        const matchesCategory = activeFilter === "all" || p.category === activeFilter;
        const matchesSearch = !productSearchQuery || p.name.toLowerCase().includes(productSearchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    }).sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

    // Get unique mounting types for tabs
    const uniqueMountingTypes = Array.from(new Set(currentCategory.products.map(p => p.category)));
    const shortCategoryName = currentCategory.title.includes(" - ")
        ? currentCategory.title.split(" - ")[1].toUpperCase()
        : currentCategory.title.toUpperCase();

    // Variants for staggered animations using framer-motion (used only for tagline)
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.05,
                ease: "easeInOut",
            },
        },
    }
    const childVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0, transition: { ease: "easeInOut", duration: 1 } },
    }

    // Update tagline visibility based on scroll direction
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY
            setTaglineVisible(currentScrollY < prevScrollY.current)
            prevScrollY.current = currentScrollY
        }
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [])

    // Measure background image height: from wrapper top to BLUWAE description bottom
    useEffect(() => {
        const measure = () => {
            if (bgWrapperRef.current && bluwaeDescRef.current) {
                const wrapperTop = bgWrapperRef.current.getBoundingClientRect().top
                const descBottom = bluwaeDescRef.current.getBoundingClientRect().bottom
                setBgImageHeight(descBottom - wrapperTop)
            }
        }
        measure()
        window.addEventListener("resize", measure)
        window.addEventListener("load", measure)
        return () => {
            window.removeEventListener("resize", measure)
            window.removeEventListener("load", measure)
        }
    }, [])

    // Update current time (India Time) every minute
    useEffect(() => {
        const updateIndiaTime = () => {
            const options: Intl.DateTimeFormatOptions = {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
                timeZone: "Asia/Kolkata",
            }
            setCurrentTime(new Date().toLocaleTimeString("en-US", options))
        }
        updateIndiaTime()
        const interval = setInterval(updateIndiaTime, 60000)
        return () => clearInterval(interval)
    }, [])

    return (
        <main className="relative">
            {/* HEADER */}
            <Header transparentBg />

            {/* MAIN CONTENT */}
            <div className="w-full bg-[#0f0f0f] pt-[118px] md:pt-[230px]" style={{
                backgroundImage: "linear-gradient(146.59deg, #004063 4.52%, #0F0F0F 49.04%)",
                backgroundSize: "100% 60.76vw",
                backgroundRepeat: "no-repeat",
            }}>
                {/* Title + Search Row */}
                <div className="w-full px-[7.5vw]">
                    {currentCategory.h1?.trim() && (
                        <h1 className="font-inter-tight font-normal text-[24px] md:text-[40px] leading-[115%] text-white mb-[16px] md:mb-[24px]">
                            {currentCategory.h1.trim()}
                        </h1>
                    )}
                    <div className="flex justify-between items-center">
                        {currentCategory.h1?.trim() ? (
                            <p className="font-manrope font-bold text-[16px] md:text-[24px] leading-[110%] text-white uppercase m-0 align-middle">
                                ALL {shortCategoryName} <span className="font-manrope font-normal text-[14px] leading-[100%] text-[#AEAEAE] align-middle ml-[8px]">({filteredProducts.length})</span>
                            </p>
                        ) : (
                            <h1 className="font-manrope font-bold text-[16px] md:text-[24px] leading-[110%] text-white uppercase m-0 align-middle">
                                ALL {shortCategoryName} <span className="font-manrope font-normal text-[14px] leading-[100%] text-[#AEAEAE] align-middle ml-[8px]">({filteredProducts.length})</span>
                            </h1>
                        )}
                        {/* Search Bar */}
                        <div className="relative flex items-center h-[30px] md:h-auto">
                            <svg className="absolute left-[12px] md:left-[16px] text-white/40 w-[14px] h-[14px] md:w-[16px] md:h-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Search your product..."
                                value={productSearchQuery}
                                onChange={(e) => setProductSearchQuery(e.target.value)}
                                className="bg-transparent border border-white/20 text-white font-inter-tight text-[12px] md:text-[14px] pl-[34px] md:pl-[40px] pr-[12px] md:pr-[16px] py-[6px] md:py-[10.5px] outline-none w-[140px] sm:w-[200px] md:w-[280px] transition-colors focus:border-white h-[30px] md:h-auto"
                            />
                        </div>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="w-full px-[7.5vw] mt-[48px] md:mt-[65px] pb-[26px] md:pb-[48px] overflow-x-auto no-scrollbar">
                    <div className="flex gap-[24px] md:gap-[32px] w-max">
                        {[
                            { label: `ALL ${shortCategoryName}`, value: "all" },
                            ...uniqueMountingTypes.map(mt => ({
                                label: mt.replace(/-/g, ' ').toUpperCase(),
                                value: mt
                            }))
                        ].map((tab) => (
                            <button
                                key={tab.value}
                                onClick={() => setActiveFilter(tab.value)}
                                className={`bg-transparent border-0 border-b-[2px] border-solid text-[10px] md:text-[14px] leading-[100%] align-middle cursor-pointer pb-[6px] pt-0 px-0 uppercase transition-colors duration-300 font-manrope ${activeFilter === tab.value ? "border-white text-white font-bold md:font-normal" : "border-transparent text-white/40 font-normal"}`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Grid - rendered in row groups with dividers */}
                <div className="w-full px-[7.5vw] pb-[60px] md:pb-[80px]">
                    {(() => {
                        const groups: typeof filteredProducts[] = [];
                        const firstGroupSize = Math.min(5, filteredProducts.length);
                        if (firstGroupSize > 0) {
                            groups.push(filteredProducts.slice(0, firstGroupSize));
                        }
                        if (filteredProducts.length > firstGroupSize) {
                            groups.push(filteredProducts.slice(firstGroupSize));
                        }

                        return groups.map((group, groupIndex) => {
                            const globalStart = groupIndex === 0 ? 0 : 5;

                            return (
                                <div key={groupIndex}>
                                    {groupIndex === 1 && (
                                        <div className="w-full h-[1px] bg-white/10 mt-[40px] md:mt-[65px] mb-[40px] md:mb-[65px]" />
                                    )}
                                    <div className={`grid grid-cols-2 md:grid-cols-4 gap-x-[16px] md:gap-x-[1.67vw] ${groupIndex === 0 ? 'gap-y-[40px] md:gap-y-[62px]' : 'gap-y-[40px] md:gap-y-[65px]'}`}>
                                        {group.map((product, index) => {
                                            const globalIndex = globalStart + index;
                                            const isFeatured = globalIndex === 0 && filteredProducts.length >= 5;

                                            return (
                                                <Link
                                                    href={`/portfolio/${categoryId}/${product.id}`}
                                                    key={product.name}
                                                    className={`${isFeatured ? 'col-span-2 row-span-2 flex flex-col h-full' : 'col-span-1 block'}`}
                                                >
                                                    <div
                                                        className={`relative overflow-hidden group w-full bg-[#1a1a1a] ${isFeatured ? 'flex-1 aspect-[345/349] md:aspect-auto' : 'aspect-[277/234]'}`}
                                                    >
                                                        <Image
                                                            src={product.image}
                                                            alt={getProductImageAlt(product.id, product.name)}
                                                            fill
                                                            quality={90}
                                                            priority={globalIndex === 0}
                                                            fetchPriority={globalIndex === 0 ? "high" : "auto"}
                                                            sizes={isFeatured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                                                            className={`object-cover transition-all duration-700 ease-in-out ${product.hoverImage ? 'group-hover:opacity-0' : 'group-hover:scale-110'}`}
                                                        />
                                                        {product.hoverImage && (
                                                            <Image
                                                                src={product.hoverImage}
                                                                alt=""
                                                                fill
                                                                quality={90}
                                                                sizes={isFeatured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                                                                className="object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out"
                                                            />
                                                        )}
                                                    </div>
                                                    <p className="font-inter-tight font-normal text-[12px] leading-[105%] text-white mt-[26px] md:mt-[50px] mb-0 uppercase tracking-normal align-middle">
                                                        {product.name}
                                                    </p>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        });
                    })()}

                    {filteredProducts.length === 0 ? (
                        <div className="py-[48px] md:py-[72px] border-t border-b border-white/10">
                            <p className="font-inter-tight font-normal text-[18px] md:text-[24px] text-white/80 m-0 mb-[12px]">
                                {currentCategory.products.length === 0
                                    ? "Products coming soon"
                                    : "No matching products found"}
                            </p>
                            <p className="font-manrope font-normal text-[13px] md:text-[14px] text-[#AEAEAE] m-0">
                                {currentCategory.products.length === 0
                                    ? "This category does not have any listed products yet. Explore our other solutions in the portfolio."
                                    : "Try clearing your search or filter to see all products in this category."}
                            </p>
                        </div>
                    ) : (
                        <div className="w-full h-[1px] bg-white/10 mt-[40px] md:mt-[65px]" />
                    )}
                </div>

                {/* Description & CMS SEO Content Section */}
                <div className="w-full px-[7.5vw] pb-[60px] md:pb-[120px] pt-[58px] md:pt-[0px] -mt-[60px] md:-mt-[0px]">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-[16px] md:gap-[1.67vw]">
                        <div className="col-span-1 md:col-span-2">
                            <h2 className="font-inter-tight font-normal text-[20px] md:text-[40px] leading-[105%] text-white m-0 mb-[26px] md:mb-[32px]">
                                {currentCategory.introHeading?.trim() || currentCategory.title}
                            </h2>
                            {currentCategory.introContent?.trim() && (
                                <p className="font-manrope font-normal text-[12px] md:text-[14px] leading-[120%] md:leading-normal text-[#AEAEAE] m-0 mb-[20px] md:mb-[24px]">
                                    {currentCategory.introContent.trim()}
                                </p>
                            )}
                            {currentCategory.paragraphs.map((pText, pIdx) => (
                                <p key={pIdx} className={`font-manrope font-normal text-[12px] md:text-[14px] leading-[120%] md:leading-normal text-[#AEAEAE] m-0 ${pIdx === currentCategory.paragraphs.length - 1 ? 'mb-0' : 'mb-[20px] md:mb-[24px]'}`}>
                                    {pText}
                                </p>
                            ))}
                        </div>
                    </div>

                    {currentCategory.sections && currentCategory.sections.length > 0 && (
                        <div className="mt-[48px] md:mt-[72px] pt-[40px] border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-[32px] md:gap-[48px]">
                            {currentCategory.sections.map((sec, sIdx) => (
                                <div key={sIdx}>
                                    {sec.heading && (
                                        <h2 className="font-inter-tight font-normal text-[18px] md:text-[26px] leading-[120%] text-white mb-[14px]">
                                            {sec.heading}
                                        </h2>
                                    )}
                                    {sec.content && (
                                        <p className="font-manrope font-normal text-[12px] md:text-[14px] leading-[150%] text-[#AEAEAE] whitespace-pre-line">
                                            {sec.content}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {currentCategory.faqs && currentCategory.faqs.length > 0 && (
                        <div className="mt-[48px] md:mt-[72px] pt-[40px] border-t border-white/10">
                            <h2 className="font-inter-tight font-normal text-[20px] md:text-[32px] leading-[115%] text-white mb-[24px] md:mb-[32px]">
                                Frequently Asked Questions
                            </h2>
                            <div className="space-y-6 max-w-3xl">
                                {currentCategory.faqs.map((faq, fIdx) => (
                                    <div key={fIdx} className="border-b border-white/10 pb-5">
                                        <h3 className="font-inter-tight font-normal text-[16px] md:text-[18px] text-white mb-2">
                                            {faq.question}
                                        </h3>
                                        <p className="font-manrope font-normal text-[12px] md:text-[14px] leading-[150%] text-[#AEAEAE]">
                                            {faq.answer}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <Footer />

            <style jsx>{`
                :global(.filter-wae-blue) {
                  filter: invert(16%) sepia(93%) saturate(1599%) hue-rotate(180deg) brightness(96%) contrast(105%) !important;
                }
            `}</style>

            <style jsx global>{`
                body {
                    margin: 0;
                    padding: 0;
                }
            `}</style>
        </main>
    )
}

export default function ProductListingPageClient({ categoryData }: { categoryData: CategoryData }) {
    return <ProductListingContent categoryData={categoryData} />
}
