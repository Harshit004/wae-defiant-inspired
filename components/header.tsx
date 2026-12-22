"use client"

import type { FC } from "react"
import { useRef, Fragment, useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import images from "@/data/images.json"

// Shared container class for consistent margins across all screens
const containerClass = "w-full px-[clamp(16px,6.1vw,32px)] md:px-[7.5vw]"
const HEADER_LOGO_URL = images["header/logo-christmas.png"]

interface MenuItem {
    text: string
    href: string
    isDeadLink?: boolean
}

// Menu data
const productsItems: MenuItem[] = [
    { text: "À propos", href: "/profile" },
    { text: "Portfolio", href: "/portfolio" },
    { text: "Reimagine Work", href: "/careers" },
]
const blueprintItems: MenuItem[] = [
    { text: "Sustainability", href: "/sustainability" },
    { text: "Activism", href: "/activism" },
    { text: "Compliance", href: "/compliance" },
]
const etceteraItems: MenuItem[] = [
    { text: "Perspectives", href: "/perspectives" },
    { text: "Mentioned", href: "/news-and-updates" },
    { text: "Dialogue", href: "/contact-us" },
]

const mobileMenuSections: { category: string; items: MenuItem[] }[] = [
    {
        category: "INSIDE WAE",
        items: [
            { text: "À propos", href: "/profile" },
            { text: "Portfolio", href: "/portfolio" },
            { text: "Reimagine Work", href: "/careers" },
        ],
    },
    {
        category: "RESPONSIBILITY",
        items: [
            { text: "Sustainability", href: "/sustainability" },
            { text: "Activism", href: "/activism" },
            { text: "Compliance", href: "/compliance" },
        ],
    },
    {
        category: "ETCETERA",
        items: [
            { text: "Perspectives", href: "/perspectives" },
            { text: "Mentioned", href: "/news-and-updates" },
            { text: "Dialogue", href: "/contact-us" },
        ],
    },
    {
        category: "POLICIES",
        items: [
            { text: "Terms of Use", href: "/terms-of-use" },
            { text: "Cookie Policy", href: "/cookie-policy" },
            { text: "Data Privacy Policy", href: "/data-privacy-policy" },
        ],
    },
]

const Header: FC<{ transparentBg?: boolean }> = ({ transparentBg = false }) => {
    const headerRef = useRef<HTMLDivElement>(null)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = ""
        }
        return () => {
            document.body.style.overflow = ""
        }
    }, [mobileMenuOpen])

    return (
        <>
            <div>
                <header ref={headerRef} className="w-full absolute top-0 left-0 z-50 pb-[clamp(14px,4vw,20px)] md:pb-[clamp(16px,1.39vw,24px)] text-white" style={{ backgroundColor: transparentBg ? 'transparent' : '#0D0D0D' }}>
                    <div className={containerClass}>
                        {/* Mobile Header */}
                        <div className="md:hidden flex justify-between items-center pt-[clamp(14px,5.09vw,22px)] pb-[clamp(12px,4.07vw,18px)]">
                            <Link href="/">
                                <Image
                                    src={HEADER_LOGO_URL}
                                    alt="WAE Logo"
                                    width={740}
                                    height={445}
                                    priority
                                    unoptimized
                                    className="h-[clamp(38px,11.8vw,56px)] w-auto aspect-[740/445] object-contain"
                                />
                            </Link>
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="text-white p-[clamp(6px,2vw,10px)] focus:outline-none cursor-pointer"
                                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                            >
                                {mobileMenuOpen ? (
                                    <X className="w-[clamp(20px,6.1vw,26px)] h-[clamp(20px,6.1vw,26px)] text-white" strokeWidth={1.5} />
                                ) : (
                                    <svg viewBox="0 0 22 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[clamp(18px,5.47vw,24px)] h-auto aspect-[22/20]">
                                        <path d="M1 1.5H20.5M1 9.5H20.5M1 17.5H20.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        
                        {/* Mobile Header Full-Width Divider */}
                        <div className="md:hidden absolute left-0 right-0 border-b border-[#FFFFFF4D]" />

                        {/* Mobile Slide-In Full-Screen Menu */}
                        <div
                            className={`md:hidden fixed inset-0 z-[100] bg-[#000000] text-white overflow-y-auto px-[clamp(16px,6.1vw,32px)] transition-transform duration-300 ease-in-out ${
                                mobileMenuOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
                            }`}
                        >
                            {/* Header Row inside Menu */}
                            <div className="flex justify-between items-center pt-[clamp(14px,5.09vw,22px)] pb-[clamp(12px,4.07vw,18px)]">
                                <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                                    <Image
                                        src={HEADER_LOGO_URL}
                                        alt="WAE Logo"
                                        width={740}
                                        height={445}
                                        priority
                                        unoptimized
                                        className="h-[clamp(38px,11.8vw,56px)] w-auto aspect-[740/445] object-contain"
                                    />
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-white p-[clamp(6px,2vw,10px)] focus:outline-none cursor-pointer"
                                    aria-label="Close menu"
                                >
                                    <X className="w-[clamp(20px,6.1vw,26px)] h-[clamp(20px,6.1vw,26px)] text-white" strokeWidth={1.5} />
                                </button>
                            </div>

                            {/* Clamped gap under the header */}
                            <div className="mt-[clamp(16px,5.34vw,24px)] flex justify-between items-start w-full">
                                {/* Left Column: ORIGIN */}
                                <div className="flex flex-col">
                                    <span
                                        className="uppercase"
                                        style={{
                                            fontFamily: "'Inter Tight', sans-serif",
                                            fontWeight: 400,
                                            fontSize: "clamp(9.5px, 2.67vw, 12px)",
                                            lineHeight: "105%",
                                            letterSpacing: "0%",
                                            color: "#FFFFFF",
                                        }}
                                    >
                                        ORIGIN
                                    </span>
                                    <div
                                        className="mt-[clamp(6px,2.04vw,10px)]"
                                        style={{
                                            fontFamily: "'Inter Tight', sans-serif",
                                            fontWeight: 500,
                                            fontSize: "clamp(11px, 3.18vw, 14px)",
                                            lineHeight: "120%",
                                            letterSpacing: "0%",
                                            color: "#FFFFFF",
                                        }}
                                    >
                                        20.5937° N<br />78.9629° E
                                    </div>
                                </div>

                                {/* Right Column: OBJECTIVE */}
                                <div className="flex flex-col items-start w-[clamp(120px,29.23vw,180px)]">
                                    <span
                                        className="uppercase"
                                        style={{
                                            fontFamily: "'Inter Tight', sans-serif",
                                            fontWeight: 400,
                                            fontSize: "clamp(9.5px, 2.67vw, 12px)",
                                            lineHeight: "105%",
                                            letterSpacing: "0%",
                                            color: "#FFFFFF",
                                        }}
                                    >
                                        OBJECTIVE
                                    </span>
                                    <div
                                        className="mt-[clamp(6px,2.04vw,10px)]"
                                        style={{
                                            fontFamily: "'Inter Tight', sans-serif",
                                            fontWeight: 500,
                                            fontSize: "clamp(11px, 3.18vw, 14px)",
                                            lineHeight: "120%",
                                            letterSpacing: "0%",
                                            color: "#FFFFFF",
                                        }}
                                    >
                                        To lead the way in sustainability ahead of the rest
                                    </div>
                                </div>
                            </div>

                            {/* Clamped gap before INSIDE WAE */}
                            <div className="mt-[clamp(32px,11.96vw,52px)]">
                                {mobileMenuSections.map((sec, secIdx) => (
                                    <div key={secIdx} className="mb-[clamp(22px,7.63vw,34px)]">
                                        {/* Section Header */}
                                        <span
                                            className="uppercase block"
                                            style={{
                                                fontFamily: "'Inter Tight', sans-serif",
                                                fontWeight: 400,
                                                fontSize: "clamp(9.5px, 2.67vw, 12px)",
                                                lineHeight: "105%",
                                                letterSpacing: "0%",
                                                color: "#FFFFFF",
                                            }}
                                        >
                                            {sec.category}
                                        </span>

                                        {/* Clamped gap, horizontal divider, clamped gap */}
                                        <div className="my-[clamp(10px,3.05vw,14px)] w-full h-[1px] bg-white/20" />

                                        {/* Menu Items with clamped gap */}
                                        <div className="flex flex-col gap-[clamp(4px,1.53vw,8px)]">
                                            {sec.items.map((item, itemIdx) => (
                                                item.isDeadLink ? (
                                                    <div key={itemIdx} className="flex items-center gap-[clamp(8px,3.05vw,14px)] cursor-default select-none">
                                                        <span
                                                            style={{
                                                                fontFamily: "'Inter Tight', sans-serif",
                                                                fontWeight: 400,
                                                                fontSize: "clamp(18px, 5.22vw, 24px)",
                                                                lineHeight: "105%",
                                                                letterSpacing: "0%",
                                                                color: "#AEAEAE",
                                                            }}
                                                        >
                                                            {item.text}
                                                        </span>
                                                        <img
                                                            src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/18f6211c-9bbc-42d0-5640-8d5589020800/public"
                                                            alt="Coming Soon"
                                                            style={{
                                                                height: "clamp(16px, 5.09vw, 22px)",
                                                                aspectRatio: "65 / 14",
                                                                objectFit: "contain",
                                                                display: "inline-block",
                                                            }}
                                                        />
                                                    </div>
                                                ) : (
                                                    <Link
                                                        key={itemIdx}
                                                        href={item.href}
                                                        onClick={() => setMobileMenuOpen(false)}
                                                        style={{
                                                            fontFamily: "'Inter Tight', sans-serif",
                                                            fontWeight: 400,
                                                            fontSize: "clamp(18px, 5.22vw, 24px)",
                                                            lineHeight: "105%",
                                                            letterSpacing: "0%",
                                                            color: "#FFFFFF",
                                                        }}
                                                        className="transition-colors hover:text-white/70"
                                                    >
                                                        {item.text}
                                                    </Link>
                                                )
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Bottom extra padding */}
                            <div className="pb-[clamp(28px,10.18vw,44px)]" />
                        </div>

                        {/* Desktop Header */}
                        <div className="hidden md:grid grid-cols-[auto_minmax(0.75rem,1.1fr)_auto_minmax(0.75rem,1.1fr)_auto_minmax(1rem,1.2fr)_auto_minmax(0.75rem,1fr)_auto_minmax(0.75rem,0.9fr)_auto] items-start pt-[clamp(20px,2.08vw,36px)]">
                            {/* Headings */}
                            <div className="uppercase pb-[clamp(6px,0.694vw,12px)] flex items-center" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500, fontSize: "clamp(12.5px, calc(0.833vw + 0.5px), 20.5px)", lineHeight: "100%" }}>PERSONA</div>
                            <div></div>
                            <div className="uppercase pb-[clamp(6px,0.694vw,12px)] flex items-center" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500, fontSize: "clamp(12.5px, calc(0.833vw + 0.5px), 20.5px)", lineHeight: "100%" }}>ORIGIN</div>
                            <div></div>
                            <div className="uppercase pb-[clamp(6px,0.694vw,12px)] flex items-center" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500, fontSize: "clamp(12.5px, calc(0.833vw + 0.5px), 20.5px)", lineHeight: "100%" }}>OBJECTIVE</div>
                            <div></div>
                            <div className="uppercase pb-[clamp(6px,0.694vw,12px)] flex items-center" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500, fontSize: "clamp(12.5px, calc(0.833vw + 0.5px), 20.5px)", lineHeight: "100%" }}>INSIDE WAE</div>
                            <div></div>
                            <div className="uppercase pb-[clamp(6px,0.694vw,12px)] flex items-center" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500, fontSize: "clamp(12.5px, calc(0.833vw + 0.5px), 20.5px)", lineHeight: "100%" }}>RESPONSIBILITY</div>
                            <div></div>
                            <div className="uppercase pb-[clamp(6px,0.694vw,12px)] flex items-center" style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500, fontSize: "clamp(12.5px, calc(0.833vw + 0.5px), 20.5px)", lineHeight: "100%" }}>ETCETERA</div>

                            {/* Divider */}
                            <div className="col-span-11 w-full h-px bg-[#FFFFFF4D] mb-[clamp(6px,0.694vw,12px)]" />

                            {/* Logo */}
                            <div className="row-span-6 w-full h-full relative group z-20">
                                <Link
                                    href="/"
                                    className="block absolute top-[clamp(2px,0.28vw,6px)] left-1/2 -translate-x-1/2 w-[clamp(112px,9.44vw,190px)]"
                                >
                                    <Image
                                        src={HEADER_LOGO_URL}
                                        alt="WAE Logo"
                                        width={740}
                                        height={445}
                                        priority
                                        unoptimized
                                        className="w-full h-auto object-contain"
                                    />
                                </Link>
                                <div className="absolute left-1/2 top-[clamp(96px,6.8vw,148px)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center h-[clamp(40px,3.47vw,56px)] pointer-events-none w-[clamp(240px,18vw,360px)]">
                                    <div className="w-[1px] bg-[#666666] h-[clamp(36px,3.125vw,50px)]"></div>
                                    <div className="ml-[clamp(8px,0.694vw,12px)] w-max max-w-[clamp(201px,16vw,320px)]" style={{
                                        fontFamily: "'Manrope', sans-serif",
                                        fontWeight: 500,
                                        fontSize: "clamp(10.5px, calc(0.694vw + 0.5px), 15.5px)",
                                        lineHeight: "130%",
                                        color: "white"
                                    }}>
                                        Six. The perfect number.<br />
                                        Wholeness in form. Freedom in motion.<br />
                                        Balance by design.
                                    </div>
                                </div>
                            </div>
                            <div className="row-span-6"></div>

                            {/* Coordinates */}
                            <div
                                className="row-span-6 mr-1 pt-1 relative group w-max"
                                style={{
                                    fontFamily: "'Inter Tight', sans-serif",
                                    fontWeight: 500,
                                    fontSize: "clamp(11.5px, calc(0.764vw + 0.5px), 18.5px)",
                                    lineHeight: "130%",
                                    color: "#ffffff",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                <div className="group-hover:opacity-0 transition-opacity duration-300">
                                    20.5937° N
                                    <br />
                                    78.9629° E
                                </div>
                                <div className="absolute top-1 left-0 opacity-0 group-hover:opacity-50 transition-opacity duration-300 pointer-events-none">
                                    <Image src="/image-571.png" alt="India Flag" width={60} height={40} className="w-[clamp(38px,2.64vw,60px)] h-auto object-cover rounded-sm" />
                                </div>
                            </div>
                            <div className="row-span-6"></div>

                            {/* Tagline */}
                            <div
                                className="row-span-6 mr-1 pt-1"
                                style={{
                                    fontFamily: "'Inter Tight', sans-serif",
                                    fontWeight: 500,
                                    fontSize: "clamp(11.5px, calc(0.764vw + 0.5px), 18.5px)",
                                    lineHeight: "130%",
                                    color: "#ffffff",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                To lead the way in<br />sustainability ahead of the<br />rest
                            </div>
                            <div className="row-span-6"></div>

                            {/* Menu Items Flattened */}
                            {[0, 1, 2].map((i) => (
                                <Fragment key={i}>
                                    {/* Inside WAE Item */}
                                    <div
                                        style={{
                                            fontFamily: "'Inter Tight', sans-serif",
                                            fontWeight: 500,
                                            fontSize: "clamp(11.5px, calc(0.764vw + 0.5px), 18.5px)",
                                            lineHeight: "110%",
                                        }}
                                    >
                                        {productsItems[i] ? (
                                            <Link href={productsItems[i].href || "#"} className="contents">
                                                <div className="c--anim-btn pb-[clamp(5px,0.556vw,10px)]">
                                                    <div className="text-container">
                                                        <span className="c-anim-btn">{productsItems[i].text}</span>
                                                        <span className="block">{productsItems[i].text}</span>
                                                    </div>
                                                    <span className="menu-arrow blueprint-arrow">
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            className="w-[clamp(12px,0.833vw,18px)] h-[clamp(12px,0.833vw,18px)]"
                                                        >
                                                            <line x1="5" y1="12" x2="19" y2="12" />
                                                            <polyline points="12 5 19 12 12 19" />
                                                        </svg>
                                                    </span>
                                                </div>
                                            </Link>
                                        ) : null}
                                    </div>
                                    <div></div>

                                    {/* RESPONSIBILITY Item */}
                                    <div
                                        style={{
                                            fontFamily: "'Inter Tight', sans-serif",
                                            fontWeight: 500,
                                            fontSize: "clamp(11.5px, calc(0.764vw + 0.5px), 18.5px)",
                                            lineHeight: "110%",
                                        }}
                                    >
                                        {blueprintItems[i] ? (
                                            blueprintItems[i].isDeadLink ? (
                                                <div className="flex items-center gap-[6px] pb-2 cursor-default select-none">
                                                    <span style={{ color: "#AEAEAE", whiteSpace: "nowrap" }}>
                                                        {blueprintItems[i].text}
                                                    </span>
                                                    <img
                                                        src="https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/18f6211c-9bbc-42d0-5640-8d5589020800/public"
                                                        alt="Coming Soon"
                                                        style={{
                                                            height: "clamp(12px, 0.833vw, 18px)",
                                                            aspectRatio: "65 / 14",
                                                            objectFit: "contain",
                                                            display: "inline-block",
                                                        }}
                                                    />
                                                </div>
                                            ) : (
                                                <Link href={blueprintItems[i].href || "#"} className="contents">
                                                    <div className="c--anim-btn pb-[clamp(5px,0.556vw,10px)]">
                                                        <div className="text-container">
                                                            <span className="c-anim-btn">{blueprintItems[i].text}</span>
                                                            <span className="block">{blueprintItems[i].text}</span>
                                                        </div>
                                                        <span className="menu-arrow blueprint-arrow">
                                                            <svg
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                viewBox="0 0 24 24"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="2"
                                                                className="w-[clamp(12px,0.833vw,18px)] h-[clamp(12px,0.833vw,18px)]"
                                                            >
                                                                <line x1="5" y1="12" x2="19" y2="12" />
                                                                <polyline points="12 5 19 12 12 19" />
                                                            </svg>
                                                        </span>
                                                    </div>
                                                </Link>
                                            )
                                        ) : null}
                                    </div>
                                    <div></div>

                                    {/* ETCETERA Item */}
                                    <div
                                        style={{
                                            fontFamily: "'Inter Tight', sans-serif",
                                            fontWeight: 500,
                                            fontSize: "clamp(11.5px, calc(0.764vw + 0.5px), 18.5px)",
                                            lineHeight: "110%",
                                        }}
                                    >
                                        {etceteraItems[i] ? (
                                            <Link href={etceteraItems[i].href || "#"} className="contents">
                                                <div className="c--anim-btn pb-[clamp(5px,0.556vw,10px)]">
                                                    <div className="text-container">
                                                        <span className="c-anim-btn">{etceteraItems[i].text}</span>
                                                        <span className="block">{etceteraItems[i].text}</span>
                                                    </div>
                                                    <span className="menu-arrow blueprint-arrow">
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            className="w-[clamp(12px,0.833vw,18px)] h-[clamp(12px,0.833vw,18px)]"
                                                        >
                                                            <line x1="5" y1="12" x2="19" y2="12" />
                                                            <polyline points="12 5 19 12 12 19" />
                                                        </svg>
                                                    </span>
                                                </div>
                                            </Link>
                                        ) : null}
                                    </div>

                                    {/* Spanning border */}
                                    <div className="col-span-5 border-b border-[#FFFFFF4D] mb-[clamp(5px,0.556vw,10px)]"></div>
                                </Fragment>
                            ))}
                        </div>
                    </div>
                </header>
            </div>

            {/* Header animation styles */}
            <style jsx>{`
                .c--anim-btn {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }
                .text-container {
                    height: 1.25em;
                    overflow: hidden;
                    white-space: nowrap;
                }
                .text-container span {
                    display: block;
                    height: 1.25em;
                    line-height: 1.25em;
                }
                .c-anim-btn {
                    display: block;
                    margin-top: 0;
                    margin-bottom: 0.5em;
                    transition: margin-top 0.5s;
                }
                .c--anim-btn:hover .c-anim-btn {
                    margin-top: -1.75em;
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
            `}</style>
        </>
    )
}

export default Header
