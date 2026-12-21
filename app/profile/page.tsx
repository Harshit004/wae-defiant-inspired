"use client"

import { type FC, type ReactNode, useState } from "react"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import images from "@/data/images.json"

const CONTAINER = "w-full px-6 sm:px-8 md:px-[7.5vw]"

interface TeamMember {
  name: string
  role: string
  image: string
  linkedin?: string
  precrop?: boolean
  bio?: string
}

const RETAINED_PILLARS = [
  {
    number: "01",
    title: "Environmental Stewardship (Planet) -",
    description:
      "Operating within planetary boundaries: decarbonizing across Scope 1, 2 and 3 emissions, setting science-based targets toward net zero, protecting water and biodiversity, and designing waste out of the value chain. Nature is not an externality; it is the ultimate balance sheet.",
  },
  {
    number: "02",
    title: "Social Equity (People) -",
    description:
      "Creating shared value for every stakeholder: safe and dignified work, diversity, equity and inclusion, human rights due diligence across the supply chain, and a just transition that leaves no community behind. A business licensed by society must return value to society.",
  },
  {
    number: "03",
    title: "Economic Resilience (Profit) -",
    description:
      "Generating durable, long-term value instead of short-term extraction: responsible growth, integrated risk management and investment in natural and human capital. Profit is not the purpose; it is the means by which purpose endures. Together these form the first triad, the what of sustainability: the outcomes WAE exists to deliver.",
  },
]

const ADDED_PILLARS = [
  {
    number: "04",
    title: "Ethical Governance (Integrity) -",
    description:
      "Embedding transparent oversight, principled decision-making, regulatory discipline, and institutional accountability across every level of enterprise—ensuring that sustainability commitments are verifiable, defensible, and backed by governance systems.",
  },
  {
    number: "05",
    title: "Cultural Continuity (Identity) -",
    description:
      "Honouring the heritage, knowledge and values of the communities where WAE operates, and building an internal culture in which sustainability is a shared mindset, not a compliance exercise.",
  },
  {
    number: "06",
    title: "Technological Innovation (Ingenuity) -",
    description:
      "Harnessing clean technology, digitalisation, data and circular design to decouple growth from resource consumption. Innovation is the multiplier that converts commitment into capability and ambition into measurable impact.",
  },
]

const HEXAGON_VERTICES = [
  { label: "Environmental Stewardship", sub: "Planet", position: "top-0 left-1/2 -translate-x-1/2 text-center" },
  { label: "Social Equity", sub: "People", position: "top-[24%] right-0 text-center" },
  { label: "Cultural Continuity", sub: "Identity", position: "bottom-[24%] right-0 text-center" },
  { label: "Ethical Governance", sub: "Integrity", position: "bottom-0 left-1/2 -translate-x-1/2 text-center" },
  { label: "Technological Innovation", sub: "Ingenuity", position: "bottom-[24%] left-0 text-center" },
  { label: "Economic Resilience", sub: "Prosperity", position: "top-[24%] left-0 text-center" },
]

interface CoreValueItem {
  number: string
  title: string
  motto: string
  description: string
}

const CORE_VALUES_ROW_1: CoreValueItem[] = [
  {
    number: "01",
    title: "Purpose Before Convention",
    motto: "Be sustainable, especially when it is inconvenient.",
    description:
      "Our purpose is the reference point for every decision. We question accepted practice when science, responsibility or long-term consequence points to a better way.",
  },
  {
    number: "02",
    title: "Science Before Markets",
    motto: "Evidence leads. Markets follow.",
    description:
      "We investigate first, challenge assumptions and validate through evidence, rather than letting current demand define what is possible.",
  },
  {
    number: "03",
    title: "Circularity by Design",
    motto: "Water circulates. Materials endure. Waste becomes a design problem.",
    description:
      "We favour recovery over discharge, reuse over consumption, metals over disposable plastics and durability over replacement.",
  },
]

const CORE_VALUES_ROW_2: CoreValueItem[] = [
  {
    number: "04",
    title: "People Create WAE",
    motto: "Capability compounds. Dignity is non-negotiable.",
    description:
      "Our future rests on the knowledge, curiosity, skill and integrity of our people. We invest in their growth, encourage responsible dissent and believe high performance must go hand in hand with human dignity.",
  },
  {
    number: "05",
    title: "Integrity in Every System",
    motto: "Quality is what survives scrutiny.",
    description:
      "Integrity must run through our engineering, manufacturing, data, relationships and promises. Through precision, transparency and digital accountability, we make performance measurable.",
  },
  {
    number: "06",
    title: "Contribution Before Reward",
    motto: "Create consequence. Earn continuity.",
    description:
      "Profit is essential for resilience, independence and reinvestment, but it must follow from real value creation. We succeed when our work solves important problems and leaves systems measurably better than we found them.",
  },
]

const MISSION_2030_POINTS = [
  "Purify it where it is consumed.",
  "Recover it before it is discharged.",
  "Reuse it wherever technically possible.",
  "Eliminate unnecessary transport of packaged water.",
  "Reduce its carbon and material footprint.",
  "Measure every possible litre through digital intelligence.",
]

const VALUE_CODE_LINES = [
  "Purpose guides us.",
  "Science challenges us.",
  "Circularity disciplines us.",
  "People strengthen us.",
  "Integrity defines us.",
  "Contribution sustains us.",
]

const BOARD_OF_DIRECTORS: TeamMember[] = [
  {
    name: "Alka Mehta",
    role: "Executive Director - Finance & Operations",
    image: images["a-propos/team-alka-mehta.png"],
    linkedin: "https://www.linkedin.com/in/alka-mehta-8419a02a/",
    precrop: true,
    bio: "An accomplished fashion designer and business leader, Alka Mehta brings extensive experience in managing large-scale operations, complemented by a nuanced understanding of financial discipline and bottom-line performance. An early-stage investor in WAE, she serves on its Board as Executive Director – Finance & Operations, driving operational excellence, strategic alignment, and sustainable value creation",
  },
  {
    name: "Nayna Swati Dewesar",
    role: "Executive Director",
    image: images["a-propos/team-nayna-dewesar.png"],
    linkedin: "https://www.linkedin.com/in/nayna-swati-dewesar-62414a35",
    precrop: true,
    bio: "A management graduate and a founding member of WAE, Nayna Swati Dewesar has been instrumental in shaping the organisation’s operational architecture since its inception. With deep institutional knowledge and extensive operational leadership experience, she serves on the Board as Executive Director, contributing to strategic execution, organisational effectiveness and sustainable enterprise growth",
  },
  {
    name: "Meenakshi Bora",
    role: "VP - Client Relations & Operations",
    image: images["a-propos/team-meenakshi-bora.png"],
    linkedin: "https://www.linkedin.com/in/meenakshi-bora-005909aa/",
    precrop: true,
    bio: "Meenakshi Bora’s professional trajectory at WAE, from Service Manager to Vice President – CRM, reflects exceptional leadership, customer-centricity and operational acumen. She has been instrumental in strengthening customer relationship management and service delivery capabilities. She serves on the boards of WAE’s subsidiaries, contributing to strategic growth, governance and organisational excellence.",
  },
]

const EXECUTIVE_LEADERSHIP: TeamMember[] = [
  {
    name: "Satinder Kaur",
    role: "Chief Revenue Officer",
    image: images["a-propos/team-satinder-kaur.png"],
    linkedin: "https://www.linkedin.com/in/ksatinder",
    precrop: true,
  },
]

const DIRECTORS: TeamMember[] = [
  {
    name: "Avnesh Sharma",
    role: "Director - Customer Value Management",
    image: images["a-propos/team-avnesh-sharma.png"],
    linkedin: "https://www.linkedin.com/in/avneshsharma",
    precrop: true,
  },
  {
    name: "Saumya Saran",
    role: "Director - Business Partnership",
    image: images["a-propos/team-saumya-saran.png"],
    linkedin: "https://www.linkedin.com/in/saumyasaran/",
    precrop: true,
  },
  {
    name: "Rashmi Bhatia",
    role: "Director - Finance & Accounts",
    image: images["a-propos/team-rashmi-bhatia.png"],
    linkedin: "https://www.linkedin.com/in/rashmi-bhatia-6987695a/",
    precrop: true,
  },
  {
    name: "Vinita Malik",
    role: "Director - Strategy & Operations",
    image: images["a-propos/team-vinita-malik.png"],
    linkedin: "https://www.linkedin.com/in/vinita-malik-a2590381/",
    precrop: true,
  },
]

const AVPS: TeamMember[] = [
  {
    name: "Narender Kumar",
    role: "AVP - Production",
    image: images["a-propos/team-narender-kumar.png"],
    linkedin: "https://www.linkedin.com/in/narender-kumar-0445b1163/",
    precrop: true,
  },
  {
    name: "Shivika Singh",
    role: "AVP - Marketing",
    image: images["a-propos/team-shivika-singh.png"],
    linkedin: "https://www.linkedin.com/in/shivika-singh/",
    precrop: true,
  },
  {
    name: "Shivani Sharma",
    role: "AVP - Operations",
    image: images["a-propos/team-shivani-sharma.png"],
    linkedin: "https://www.linkedin.com/in/shivani-sharma-17b944141/",
    precrop: true,
  },
  {
    name: "Mamta Gautam",
    role: "AVP - Sales",
    image: images["a-propos/team-mamta-gautam.png"],
    linkedin: "https://www.linkedin.com/in/mamtagautam/",
    precrop: true,
  },
  {
    name: "Susheta Nailwal",
    role: "AVP - Sales",
    image: images["a-propos/team-susheta-nailwal.png"],
    linkedin: "https://www.linkedin.com/in/susheta-nailwal-6b9a6517/",
    precrop: true,
  },
  {
    name: "Akash Jain",
    role: "AVP - Sales",
    image: images["a-propos/team-akash-jain.png"],
    linkedin: "https://www.linkedin.com/in/akash-jain-379061b/",
    precrop: true,
  },
  {
    name: "Ritendra Sharma",
    role: "AVP - Sales",
    image: images["a-propos/team-ritendra-sharma.png"],
    linkedin: "https://www.linkedin.com/in/ritendrasharma/",
    precrop: true,
  },
  {
    name: "Biswajit Sen Chowdhury",
    role: "AVP - HR",
    image: images["a-propos/team-biswajit-chowdhury.png"],
    precrop: true,
  },
]

const DarkActionButton: FC<{ href: string; children: ReactNode }> = ({ href, children }) => (
  <Link
    href={href}
    className="group inline-flex items-center gap-[clamp(6px,2vw,8px)] border border-white px-[clamp(14px,4vw,18px)] py-[clamp(9px,2.5vw,11px)] md:px-4 md:py-2.5 text-[clamp(10px,2.6vw,12px)] md:text-[10px] font-['Manrope',sans-serif] font-medium text-white transition-colors duration-300 hover:bg-white hover:text-black"
  >
    <span>{children}</span>
    <svg
      width="8"
      height="8"
      viewBox="0 0 8 8"
      fill="none"
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M1 7L7 1M7 1H2M7 1V6" stroke="currentColor" strokeWidth="1" />
    </svg>
  </Link>
)

const LinkedInBadge: FC<{ href?: string; name: string; size?: "sm" | "md" }> = ({
  href,
  name,
  size = "sm",
}) => {
  const dimensions = size === "md" ? "w-8 h-8" : "w-6 h-6"
  const iconSize = size === "md" ? 16 : 12

  const glyph = (
    <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  )

  if (!href) {
    return (
      <span
        aria-label={`${name} LinkedIn`}
        className={`${dimensions} inline-flex items-center justify-center border border-white text-white/80 shrink-0`}
      >
        {glyph}
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on LinkedIn`}
      className={`${dimensions} inline-flex items-center justify-center border border-white text-white transition-colors duration-300 hover:bg-white hover:text-black shrink-0`}
    >
      {glyph}
    </a>
  )
}

const SixHandsMark: FC = () => (
  <svg
    width="125"
    height="133"
    viewBox="0 0 125 133"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="w-[clamp(58px,17.3vw,92px)] h-auto aspect-[125/133] md:w-[clamp(96px,8.68vw,148px)] opacity-75"
  >
    <path
      d="M74.6993 8.45328L112.495 30.7682L112.514 22.3198L74.7138 0L36.8219 22.1531L36.793 36.5296L43.9049 40.7366L81.8692 18.5394L74.6849 14.298L52.2578 27.4094L52.2722 21.5647L74.6993 8.45328Z"
      fill="white"
    />
    <path
      d="M19.42 26.5562L57.3505 4.4718L50.1516 0.235352L12.2211 22.3149L12.168 66.7192L24.4123 73.9368L31.5533 69.7837L31.6064 25.2961L24.3979 29.4933L24.3689 55.7701L19.3862 52.8379L19.42 26.5562Z"
      fill="white"
    />
    <path
      d="M7.21819 84.2314L7.34855 39.8271L0.13519 44.0342L0 88.4384L37.8388 110.69L50.1169 103.526L50.1459 95.1707L12.2347 72.8803L12.2106 81.3139L34.6039 94.4842L29.6115 97.3967L7.21819 84.2314Z"
      fill="white"
    />
    <path
      d="M50.3038 123.799L12.5037 101.479L12.4844 109.932L50.2845 132.252L88.1764 110.094L88.2054 95.7178L81.0934 91.5107L43.1339 113.708L50.3135 117.949L72.7406 104.838L72.7261 110.688L50.3038 123.799Z"
      fill="white"
    />
    <path
      d="M105.58 105.691L67.6445 127.776L74.8434 132.017L112.779 109.937L112.827 65.5331L100.583 58.3154L93.4417 62.4685L93.3886 106.951L100.597 102.759L100.626 76.4821L105.609 79.4143L105.58 105.691Z"
      fill="white"
    />
    <path
      d="M117.783 48.0187L117.653 92.423L124.866 88.2111L125.001 43.8068L87.1626 21.5605L74.8893 28.7243L74.8555 37.0795L112.767 59.3699L112.791 50.9313L90.3975 37.7659L95.3947 34.8534L117.783 48.0187Z"
      fill="white"
    />
  </svg>
)

const CUTOUT_PORTRAIT_CLASS =
  "mx-auto h-[138%] w-auto max-w-none object-contain object-top translate-y-[6%]"
const COVER_TOP_CLASS = "w-full h-full object-cover object-top"

const getTeamImageClass = (member: TeamMember) =>
  member.precrop ? COVER_TOP_CLASS : CUTOUT_PORTRAIT_CLASS

type TeamCategoryId = "board-of-directors" | "leadership-team"

interface TeamTabConfig {
  id: TeamCategoryId
  label: string
  members: TeamMember[]
}

const LEADERSHIP_TEAM: TeamMember[] = [...EXECUTIVE_LEADERSHIP, ...DIRECTORS, ...AVPS]

const TEAM_TABS: TeamTabConfig[] = [
  { id: "board-of-directors", label: "Board of Directors", members: BOARD_OF_DIRECTORS },
  { id: "leadership-team", label: "Leadership Team", members: LEADERSHIP_TEAM },
]

const TeamPortraitCard: FC<{
  member: TeamMember
  aspectClass: string
  imageClassName?: string
  compact?: boolean
  className?: string
}> = ({ member, aspectClass, imageClassName = COVER_TOP_CLASS, compact = false, className = "" }) => (
  <article data-team-card className={`group flex flex-col ${className}`}>
    <div
      className={`w-full ${aspectClass} bg-[#D7D7D7] overflow-hidden relative ${
        compact ? "mb-[clamp(16px,4.5vw,24px)] md:mb-[clamp(20px,2.2917vw,44px)]" : "mb-[clamp(14px,1.5vw,23px)]"
      }`}
    >
      <img
        src={member.image}
        alt={member.name}
        loading="lazy"
        className={`${imageClassName} grayscale transition-[filter] duration-300 group-hover:grayscale-0`}
      />
    </div>
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <h3
          className={`font-['Inter_Tight',sans-serif] font-normal text-white leading-[1.1] tracking-normal ${
            compact
              ? "text-[clamp(17px,4.6vw,22px)] md:text-[clamp(18px,1.5278vw,28px)]"
              : "text-[clamp(18px,5.1vw,24px)] md:text-[clamp(20px,1.6667vw,32px)]"
          }`}
        >
          {member.name}
        </h3>
        <p
          className={`font-['Inter_Tight',sans-serif] font-normal text-white leading-[1.1] tracking-normal ${
            compact
              ? "mt-[clamp(4px,1.2vw,8px)] md:mt-[clamp(4px,0.4167vw,8px)] text-[clamp(12px,3.1vw,14px)] md:text-[clamp(11px,0.8333vw,16px)]"
              : "mt-[clamp(6px,2vw,10px)] md:mt-[clamp(8px,0.8333vw,16px)] text-[clamp(13px,3.5vw,16px)] md:text-[clamp(14px,1.1111vw,22px)]"
          }`}
        >
          {member.role}
        </p>
      </div>
      <LinkedInBadge href={member.linkedin} name={member.name} size={compact ? "sm" : "md"} />
    </div>
  </article>
)

const TeamCollectiveSection: FC = () => {
  const [activeTab, setActiveTab] = useState<TeamCategoryId>("board-of-directors")

  return (
    <div className={CONTAINER}>
      <div className="flex flex-col lg:flex-row gap-[clamp(28px,8vw,44px)] lg:gap-0 items-stretch">
        <div className="lg:w-[clamp(210px,18.3333vw,320px)] shrink-0 lg:pr-8">
          <div className="lg:sticky lg:top-[clamp(32px,4.5vw,72px)]">
            <div
              role="tablist"
              aria-label="Leadership categories"
              className="flex flex-row lg:flex-col items-start gap-[clamp(24px,8vw,48px)] lg:gap-[clamp(24px,2.8vw,44px)] overflow-x-auto hide-scrollbar"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {TEAM_TABS.map((tab) => {
                const isActive = tab.id === activeTab
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`team-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls="team-tabpanel"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative pb-[clamp(10px,2.8vw,16px)] lg:pb-[clamp(10px,1.2vw,18px)] whitespace-nowrap shrink-0 text-left font-['Inter_Tight',sans-serif] font-normal text-[clamp(16px,4.6vw,22px)] md:text-[clamp(18px,1.6667vw,32px)] leading-[1.1] tracking-normal transition-colors duration-200 cursor-pointer ${
                      isActive ? "text-white" : "text-[#AEAEAE] hover:text-white/80"
                    }`}
                  >
                    {tab.label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 right-0 h-px bg-white transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div
          id="team-tabpanel"
          role="tabpanel"
          aria-labelledby={`team-tab-${activeTab}`}
          className="flex-1 min-w-0 lg:border-l lg:border-white/30 lg:pl-[clamp(28px,4.2361vw,68px)]"
        >
          {activeTab === "board-of-directors" ? (
            <div className="space-y-[clamp(44px,5.5556vw,100px)]">
              {BOARD_OF_DIRECTORS.map((member) => (
                <article
                  key={member.name}
                  className="group flex flex-col md:flex-row md:items-end gap-6 md:gap-[clamp(24px,3.4vw,56px)]"
                >
                  <div className="w-full max-w-[clamp(280px,88vw,380px)] md:max-w-none md:w-[clamp(240px,24.5833vw,520px)] shrink-0 aspect-[354/334] bg-[#D7D7D7] overflow-hidden relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      className={`${getTeamImageClass(member)} grayscale transition-[filter] duration-300 group-hover:grayscale-0`}
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(20px,1.6667vw,34px)] leading-[1.1] tracking-normal text-white">
                          {member.name}
                        </h3>
                        <p className="mt-[clamp(8px,0.8333vw,16px)] font-['Inter_Tight',sans-serif] font-normal text-[clamp(14px,1.1111vw,22px)] leading-[1.1] tracking-normal text-white">
                          {member.role}
                        </p>
                      </div>
                      <LinkedInBadge href={member.linkedin} name={member.name} size="md" />
                    </div>

                    {member.bio && (
                      <p className="mt-[clamp(20px,2.2222vw,42px)] max-w-[clamp(320px,36vw,680px)] font-['Manrope',sans-serif] font-normal text-[clamp(14px,0.9722vw,20px)] leading-[1.45] md:leading-[1.4] tracking-normal text-[#AEAEAE]">
                        {member.bio}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[clamp(20px,2.7778vw,56px)] gap-y-[clamp(36px,9vw,64px)] md:gap-y-[clamp(44px,5.5556vw,100px)]">
              {LEADERSHIP_TEAM.map((member) => (
                <TeamPortraitCard
                  key={member.name}
                  member={member}
                  aspectClass="aspect-[273/258]"
                  imageClassName={getTeamImageClass(member)}
                  className="w-full max-w-[clamp(280px,88vw,380px)] sm:max-w-none min-w-0"
                  compact
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const CroppedStreamVideo: FC<{
  src: string
  title: string
  paddingTop?: string
  coverAspect?: string
  className?: string
}> = ({ src, title, paddingTop, coverAspect, className = "" }) => (
  <div
    className={`relative overflow-hidden ${className}`}
    style={!coverAspect ? { containerType: "size" } : undefined}
  >
    <div
      className={
        coverAspect
          ? "absolute inset-y-0 left-1/2 -translate-x-1/2 h-full"
          : "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      }
      style={
        coverAspect
          ? { aspectRatio: coverAspect }
          : {
              width: "max(100%, calc(100cqh * 16 / 9))",
              height: "max(100%, calc(100cqw * 9 / 16))",
              minHeight: paddingTop ? undefined : "100%",
            }
      }
    >
      <iframe
        src={src}
        title={title}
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
)

const PillarGrid: FC<{
  pillars: { number: string; title: string; description: string }[]
  className?: string
}> = ({ pillars, className = "" }) => (
  <div className={`grid grid-cols-1 md:grid-cols-3 gap-[clamp(28px,8vw,44px)] md:gap-0 ${className}`}>
    {pillars.map((pillar) => {
      const cleanTitle = pillar.title.replace(/\s*-\s*$/, "")
      return (
        <div
          key={pillar.number}
          className="border-l border-white/30 pl-[clamp(14px,4vw,20px)] md:pl-[clamp(24px,3.3333vw,56px)] md:pr-[clamp(18px,2.7778vw,48px)] flex flex-row items-start gap-[clamp(12px,4vw,20px)] md:flex-col md:gap-0"
        >
          <span className="font-['Inter_Tight',sans-serif] font-medium text-[clamp(22px,6.6vw,32px)] md:text-[clamp(28px,2.7778vw,52px)] leading-none text-white shrink-0 w-[clamp(30px,9.1vw,44px)] md:w-auto md:mb-[clamp(28px,3.8vw,56px)]">
            {pillar.number}
          </span>
          <p className="font-['Inter_Tight',sans-serif] text-[clamp(12.5px,3.3vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.35] text-[#AEAEAE] min-w-0">
            <span className="block md:inline text-white font-medium text-[clamp(14px,3.8vw,17px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.2] md:leading-[1.35] mb-[clamp(6px,2vw,10px)] md:mb-0">
              {cleanTitle}
              <span className="hidden md:inline"> -</span>
            </span>{" "}
            {pillar.description}
          </p>
        </div>
      )
    })}
  </div>
)

const RightAlignedDivider: FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-x-[clamp(24px,4.5vw,84px)]">
    <div className="md:col-start-2 md:col-span-2 border-t border-white/30" />
  </div>
)

const CoreValuesGrid: FC<{ items: CoreValueItem[]; className?: string }> = ({
  items,
  className = "",
}) => (
  <div className={`grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 ${className}`}>
    {items.map((item) => (
      <div
        key={item.number}
        className="border-l border-white/30 pl-4 md:pl-[clamp(20px,3.3333vw,56px)] md:pr-[clamp(16px,2.7778vw,48px)] flex flex-row items-start gap-4 md:flex-col md:gap-0"
      >
        <span className="font-['Inter_Tight',sans-serif] font-medium text-[clamp(26px,2.7778vw,52px)] leading-none text-white shrink-0 w-9 md:w-auto md:mb-[clamp(20px,2.5vw,44px)]">
          {item.number}
        </span>
        <div className="min-w-0 font-['Inter_Tight',sans-serif]">
          <h3 className="font-medium text-[clamp(15px,1.1111vw,22px)] leading-[1.25] text-white mb-[clamp(10px,1.1vw,18px)]">
            {item.title}
          </h3>
          <p className="italic font-normal text-[clamp(14px,0.9722vw,20px)] leading-[1.4] md:leading-[1.35] text-[#AEAEAE] mb-[clamp(12px,1.25vw,20px)]">
            {item.motto}
          </p>
          <p className="font-normal text-[clamp(14px,0.9722vw,20px)] leading-[1.45] md:leading-[1.4] text-[#AEAEAE]">
            {item.description}
          </p>
        </div>
      </div>
    ))}
  </div>
)

const ExpandSectionButton: FC<{
  expanded: boolean
  controlsId: string
  onToggle: () => void
  className?: string
}> = ({ expanded, controlsId, onToggle, className = "" }) => (
  <button
    type="button"
    aria-expanded={expanded}
    aria-controls={controlsId}
    onClick={onToggle}
    className={`group inline-flex items-center gap-3 cursor-pointer w-fit ${className}`}
  >
    <span className="font-['Manrope',sans-serif] font-normal text-[14px] leading-none tracking-normal text-[#AEAEAE] group-hover:text-white transition-colors duration-200 align-middle">
      {expanded ? "Less" : "More"}
    </span>
    <span className="w-8 h-8 rounded-full border border-[#AEAEAE]/70 group-hover:border-white flex items-center justify-center text-[#AEAEAE] group-hover:text-white transition-colors duration-200 shrink-0">
      <svg
        width="5"
        height="10"
        viewBox="0 0 5 10"
        fill="none"
        aria-hidden="true"
        className={`transition-transform duration-700 ${
          expanded ? "-rotate-90" : "rotate-90"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <path
          d="M0.75 0.75L4.25 5L0.75 9.25"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  </button>
)

const CollapsibleSection: FC<{
  id: string
  expanded: boolean
  children: ReactNode
}> = ({ id, expanded, children }) => (
  <div
    id={id}
    aria-hidden={!expanded}
    inert={!expanded ? true : undefined}
    className={`grid transition-[grid-template-rows,opacity] duration-700 motion-reduce:transition-none ${
      expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
    }`}
    style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
  >
    <div className="overflow-hidden min-h-0">{children}</div>
  </div>
)

const ProfilePage: FC = () => {
  const [showPrologueDetails, setShowPrologueDetails] = useState(false)
  const [showEthosDetails, setShowEthosDetails] = useState(false)

  const toggleSection = (
    currentlyExpanded: boolean,
    setExpanded: (next: boolean) => void,
    panelId: string,
  ) => {
    const nextExpanded = !currentlyExpanded
    setExpanded(nextExpanded)

    if (!nextExpanded || typeof window === "undefined") return

    requestAnimationFrame(() => {
      const panel = document.getElementById(panelId)
      if (!panel) return
      const rect = panel.getBoundingClientRect()
      const desiredTop = Math.min(200, Math.round(window.innerHeight * 0.22))
      if (rect.top > desiredTop) {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        window.scrollTo({
          top: window.scrollY + rect.top - desiredTop,
          behavior: prefersReduced ? "auto" : "smooth",
        })
      }
    })
  }

  return (
    <main className="min-h-screen bg-[#0F0F0F] text-white selection:bg-white/30 selection:text-white overflow-x-clip">
      <div
        className="w-full relative"
        style={{
          background: "linear-gradient(146.59deg, #004063 4.52%, #0F0F0F 49.04%)",
        }}
      >
        <Header transparentBg />

        {/* 1. HERO / THE IDENTITY */}
        <section className="w-full pt-[clamp(96px,27.48vw,124px)] md:pt-[clamp(108px,15.4861vw,260px)] pb-[clamp(48px,14.25vw,72px)] md:pb-[clamp(56px,9.0278vw,150px)]">
          <div className={CONTAINER}>
            <p className="font-['Inter_Tight',sans-serif] font-normal md:font-medium text-[clamp(11px,3.0534vw,14px)] md:text-[clamp(12px,1.1111vw,22px)] leading-[1.5] md:leading-normal tracking-normal text-[#AEAEAE] md:text-[#AEAEAE99] mb-[clamp(18px,5.598vw,26px)] md:mb-[clamp(12px,2.5vw,44px)]">
              The Identity
            </p>
            <h1 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(34px,10.687vw,48px)] md:text-[clamp(32px,4.1667vw,78px)] text-white leading-none md:leading-[1.1] tracking-normal max-w-[clamp(300px,88vw,680px)] md:max-w-[clamp(320px,83.5417vw,1600px)] mb-[clamp(22px,6.1vw,36px)] md:mb-[clamp(24px,4.7222vw,80px)]">
              Six Hands, One Horizon : The WAE
              <br className="hidden md:inline" /> Brand Narrative
            </h1>
            <CroppedStreamVideo
              src="https://customer-nqls4utgv1ytiyat.cloudflarestream.com/6e37838e8c940d80037442060806ec00/iframe?muted=true&preload=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-nqls4utgv1ytiyat.cloudflarestream.com%2F6e37838e8c940d80037442060806ec00%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false"
              title="Six Hands, One Horizon — WAE Brand Narrative"
              paddingTop="56.25%"
              className="w-full h-[clamp(185px,49.4vw,320px)] md:h-auto md:aspect-[1224/505] bg-[#141414]"
            />
          </div>
        </section>
      </div>

      {/* 2. PROLOGUE : THE GEOMETRY OF SUSTAINABILITY */}
      <section className="w-full pb-[clamp(44px,12vw,68px)] md:pb-[clamp(68px,7.0833vw,120px)]">
        <div className={CONTAINER}>
          <p className="hidden md:block font-['Manrope',sans-serif] font-normal text-[clamp(13px,1.1111vw,20px)] leading-[1.1] text-white mb-[clamp(16px,1.3889vw,24px)]">
            The Geometry of Sustainability
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(28px,8vw,40px)] lg:gap-0">
            <div className="lg:col-span-6 lg:pr-12 lg:border-r lg:border-white/30 flex flex-col justify-between">
              <h2 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(20px,5.6vw,30px)] md:text-[clamp(28px,2.7778vw,52px)] leading-[1.1] text-white">
                Prologue : The Logic of Six.
              </h2>
              <div className="mt-[clamp(64px,32vw,150px)] lg:mt-[clamp(64px,6.6667vw,96px)]">
                <SixHandsMark />
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-12 flex flex-col">
              <div className="pb-[clamp(24px,8vw,40px)] md:pb-[clamp(40px,4.0278vw,68px)] border-b border-white/30">
                <h3 className="font-['Inter_Tight',sans-serif] font-medium text-[clamp(18px,5.1vw,24px)] md:text-[clamp(20px,1.6667vw,32px)] leading-[1.2] text-white mb-[clamp(14px,4vw,20px)] md:mb-[clamp(18px,1.6667vw,28px)]">
                  Six. The perfect number
                </h3>
                <div className="space-y-[clamp(12px,3.8vw,18px)] font-['Inter_Tight',sans-serif] text-[clamp(12.5px,3.3vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.35] text-[#AEAEAE]">
                  <p>
                    Wholesome in form. Freedom in motion. Balance by Design. It needs nothing outside itself
                    to be complete. <span className="text-white font-bold">Pythagoras</span> read in it the
                    harmony of parts with the whole, and{" "}
                    <span className="text-white font-bold">Saint Augustine</span> wrote that creation was
                    completed in six days because six signifies perfection.
                  </p>
                  <p>
                    This principle of systemic completeness and interdependence provides the conceptual
                    architecture for WAE’s sustainability identity.
                  </p>
                </div>
              </div>

              <div className="pt-[clamp(24px,8vw,40px)] md:pt-[clamp(40px,4.0278vw,68px)]">
                <h3 className="font-['Inter_Tight',sans-serif] font-medium text-[clamp(18px,5.1vw,24px)] md:text-[clamp(20px,1.6667vw,32px)] leading-[1.2] text-white mb-[clamp(14px,4vw,20px)] md:mb-[clamp(18px,1.6667vw,28px)]">
                  The Mark: Six Hands, One Covenant
                </h3>
                <div className="space-y-[clamp(12px,3.8vw,18px)] font-['Inter_Tight',sans-serif] text-[clamp(12.5px,3.3vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.35] text-[#AEAEAE]">
                  <p>
                    The new WAE logo joins six hands in a single form: six commitments, one indivisible purpose.
                  </p>
                  <p>
                    The hand is humanity&apos;s oldest symbol of agency, stewardship and pledge. Six hands
                    converging declare that sustainability is not a department or a disclosure. It is a
                    collective act of custodianship shared by everyone.
                  </p>
                  <p className="text-white font-bold pt-2">The mark carries three readings:</p>
                  <div className="flex items-start gap-2">
                    <span className="text-white shrink-0" aria-hidden="true">
                      •
                    </span>
                    <p>
                      <span className="text-white font-bold">Unity in plurality - </span>
                      Each hand is distinct, yet none completes the form alone. This is systems thinking made
                      visible: value emerges from interdependence, not isolation.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-white shrink-0" aria-hidden="true">
                      •
                    </span>
                    <p>
                      <span className="text-white font-bold">Reciprocity - </span>
                      Hands reaching toward one another both give and receive. The mark expresses a regenerative,
                      not extractive, relationship with people and planet.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-white shrink-0" aria-hidden="true">
                      •
                    </span>
                    <p>
                      <span className="text-white font-bold">Continuity - </span>
                      The circle has no beginning and no end. It echoes the circular economy and the
                      intergenerational promise of the{" "}
                      <span className="text-white">
                        Brundtland Report: meeting today&apos;s needs without compromising the ability of future
                        generations to meet theirs.
                      </span>
                    </p>
                  </div>
                </div>

                <ExpandSectionButton
                  expanded={showPrologueDetails}
                  controlsId="prologue-pillars-panel"
                  onToggle={() =>
                    toggleSection(showPrologueDetails, setShowPrologueDetails, "prologue-pillars-panel")
                  }
                  className="mt-[clamp(28px,9vw,44px)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE PILLARS & HEXAGONAL COVENANT */}
      <CollapsibleSection id="prologue-pillars-panel" expanded={showPrologueDetails}>
        <div className="w-full">
        {/* 3A & 3B: RETAINED & ADDED PILLARS */}
        <section className="w-full pb-[clamp(44px,12vw,68px)] md:pb-[clamp(68px,7.0833vw,120px)]">
          <div className={CONTAINER}>
            <div className="md:border-t md:border-white/30 pt-[clamp(44px,12vw,68px)] md:pt-[clamp(60px,6.3889vw,112px)]">
              <p className="font-['Manrope',sans-serif] text-[clamp(12px,3.3vw,15px)] md:text-[clamp(14px,1.1111vw,20px)] leading-[1.1] text-white mb-[clamp(14px,4vw,20px)]">
                The Pillars
              </p>

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-[clamp(14px,4vw,24px)] mb-[clamp(32px,9vw,48px)] md:mb-[clamp(72px,7.9861vw,124px)]">
                <h2 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(22px,6.6vw,32px)] md:text-[clamp(28px,2.7778vw,52px)] leading-[1.1] text-white max-w-[clamp(300px,57vw,820px)]">
                  The Foundation : Three Pillars Retained
                </h2>
                <p className="font-['Inter_Tight',sans-serif] text-[clamp(12.5px,3.3vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.35] text-[#AEAEAE] md:max-w-[clamp(260px,24.5139vw,420px)]">
                  WAE keeps its three original pillars because they remain the load-bearing structure of
                  sustainability, codified in John Elkington&apos;s{" "}
                  <span className="text-white font-medium">
                    Triple Bottom Line of People, Planet and Profit
                  </span>
                </p>
              </div>

              <PillarGrid pillars={RETAINED_PILLARS} className="mb-[clamp(44px,12vw,68px)] md:mb-[clamp(78px,8.75vw,136px)]" />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-[clamp(14px,4vw,24px)] mb-[clamp(32px,9vw,48px)] md:mb-[clamp(78px,8.6806vw,132px)]">
                <h2 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(22px,6.6vw,32px)] md:text-[clamp(28px,2.7778vw,52px)] leading-[1.1] text-white max-w-[clamp(300px,45vw,650px)]">
                  The Evolution : Three Pillars Added
                </h2>
                <p className="font-['Inter_Tight',sans-serif] text-[clamp(12.5px,3.3vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.35] text-[#AEAEAE] md:max-w-[clamp(260px,24.5139vw,420px)]">
                  The first three pillars define what sustainability must achieve; the three new pillars
                  define how it is secured, sustained and given meaning. WAE adds them to create the hexagon.
                </p>
              </div>

              <PillarGrid pillars={ADDED_PILLARS} />
            </div>
          </div>
        </section>

        {/* 3C: POLICY LIBRARY / THE HEXAGONAL COVENANT */}
        <section className="w-full pb-[clamp(48px,6.6667vw,120px)]">
          <div className={CONTAINER}>
            <div className="border-t border-white/30 pt-[clamp(48px,6.5278vw,116px)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[clamp(24px,3.3333vw,64px)] items-start">
                <div className="lg:col-span-5">
                  <p className="font-['Inter_Tight',sans-serif] font-medium text-[clamp(13px,1.1111vw,22px)] text-[#AEAEAE99] mb-[clamp(12px,1.1111vw,20px)]">
                    Policy Library
                  </p>
                  <h2 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(26px,2.7778vw,56px)] leading-[1.1] text-white mb-[clamp(20px,2.2222vw,40px)]">
                    The Hexagonal Covenant
                  </h2>
                  <p className="font-['Inter_Tight',sans-serif] text-[clamp(14px,0.9722vw,20px)] leading-[1.45] md:leading-[1.35] text-[#AEAEAE] max-w-[clamp(300px,30vw,560px)] mb-[clamp(20px,7.7778vw,130px)]">
                    The six pillars are not a list but a system: each is load-bearing, and removing any one
                    collapses the structure.
                  </p>

                  <div className="space-y-[clamp(14px,1.1111vw,20px)] font-['Inter_Tight',sans-serif] text-[clamp(14px,0.9722vw,20px)] leading-[1.45] md:leading-[1.35] text-[#AEAEAE] max-w-[clamp(280px,26.7361vw,500px)]">
                    <p>
                      <span className="text-white font-bold">The WAE hexagon -</span> six pillars around one
                      purpose
                    </p>
                    <p>
                      The retained triad defines the outcomes; the new triad provides the conditions that make
                      them last. Governance keeps environmental claims honest, culture gives social
                      commitments their roots, and technology turns economic resilience into scalable,
                      low-carbon growth.
                    </p>
                    <p className="text-white font-medium">
                      Six hands. Six sustainability vectors. One integrated system.
                    </p>
                    <p>
                      A visual codification of WAE’s purpose: to be sustainable in everything we do, and in
                      every ambition we pursue
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col items-center">
                  <div className="relative w-full max-w-[clamp(460px,48.6111vw,940px)] md:pt-[clamp(28px,2.7778vw,56px)] md:pb-[clamp(40px,4.4444vw,84px)] md:px-[clamp(64px,6.6667vw,140px)] flex items-center justify-center">
                    <div className="w-[clamp(240px,76.3vw,360px)] md:w-full md:max-w-[clamp(220px,26.6667vw,512px)] aspect-[384/425]">
                      <img
                        src={images["a-propos/hexagonal-covenant.png"]}
                        alt="The WAE Hexagonal Covenant"
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {/* Desktop radial labels */}
                    {HEXAGON_VERTICES.map((vertex) => (
                      <div
                        key={vertex.label}
                        className={`hidden md:block absolute ${vertex.position} max-w-[clamp(105px,11.4583vw,220px)]`}
                      >
                        <p className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(11px,0.9722vw,18px)] leading-[1.3] text-white">
                          {vertex.label}
                        </p>
                        <p className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(9px,0.6944vw,14px)] leading-[1.3] text-white/75 mt-[clamp(2px,0.2778vw,6px)]">
                          {vertex.sub}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Mobile legend */}
                  <div className="grid grid-cols-2 gap-x-[clamp(16px,6vw,28px)] gap-y-[clamp(10px,3vw,16px)] w-full mt-[clamp(18px,6vw,28px)] md:hidden text-center">
                    {HEXAGON_VERTICES.map((vertex) => (
                      <p
                        key={vertex.label}
                        className="font-['Inter_Tight',sans-serif] text-[clamp(11px,3.05vw,14px)] text-white/90 leading-[1.3]"
                      >
                        {vertex.label}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        </div>
      </CollapsibleSection>

      {/* 4. THE ETHOS : WHAT WE HOLD TO BE TRUE */}
      <section className="w-full pb-[clamp(44px,12vw,68px)] md:pb-[clamp(64px,6.3889vw,112px)]">
        <div className={CONTAINER}>
          <div className="border-t border-white/30 pt-[clamp(44px,12vw,68px)] md:pt-[clamp(56px,5.6944vw,96px)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(24px,7vw,36px)] lg:gap-0">
              <div className="lg:col-span-4 lg:pr-10 lg:border-r lg:border-white/30">
                <h2 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(22px,6.6vw,32px)] md:text-[clamp(28px,2.7778vw,52px)] leading-[1.1] text-white mb-[clamp(14px,4vw,20px)]">
                  The Ethos
                </h2>
                <p className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(12px,3.3vw,15px)] md:text-[clamp(14px,1.1111vw,20px)] leading-[1.1] text-white">
                  What We Hold to Be True.
                </p>
              </div>

              <div className="lg:col-span-4 lg:px-12 flex flex-col justify-between">
                <div className="space-y-[clamp(12px,3.8vw,18px)] font-['Manrope',sans-serif] text-[clamp(12.5px,3.3vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.4] text-[#AEAEAE]">
                  <p className="text-white font-bold">
                    Jean-Paul Sartre wrote that “existence precedes essence.”
                  </p>
                  <p>
                    We find an institutional truth in that thought: an enterprise is not defined by what it
                    claims to be, but by what it chooses to become through its actions. It has meaning only when
                    the value it creates exceeds the resources it consumes and the consequences it leaves
                    behind.
                  </p>
                  <p>
                    For WAE, sustainability therefore cannot be a declared identity preceding behaviour. Our
                    essence must be earned through what we engineer, the materials we choose, the resources we
                    conserve, the waste we eliminate, the people we advance and the consequences we leave
                    behind.
                  </p>
                  <p className="text-white font-bold pt-2">
                    Our purpose is consequently simple, but deliberately demanding:
                  </p>
                  <p>To be sustainable in everything we do, and in every ambition we pursue.</p>
                </div>

                <div className="hidden lg:block mt-[clamp(28px,9vw,44px)]">
                  <ExpandSectionButton
                    expanded={showEthosDetails}
                    controlsId="ethos-manifesto-panel"
                    onToggle={() =>
                      toggleSection(showEthosDetails, setShowEthosDetails, "ethos-manifesto-panel")
                    }
                  />
                </div>
              </div>

              <div className="lg:col-span-4 lg:pl-6 flex flex-col justify-between gap-[clamp(24px,7vw,40px)]">
                <div className="space-y-[clamp(12px,3.8vw,18px)] font-['Manrope',sans-serif] text-[clamp(12.5px,3.3vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.4] text-[#AEAEAE]">
                  <p>
                    Not sustainability as positioning.
                    <br />
                    Not sustainability as compliance.
                    <br />
                    But sustainability as a continuous act of becoming—where science, engineering and
                    responsible enterprise progressively reduce the distance between what we believe and what
                    we actually do.
                  </p>
                  <p className="text-white font-bold">
                    We exist. We choose. We engineer. And through those choices, we become WAE.
                  </p>
                </div>

                <div className="w-full h-[clamp(210px,65.9vw,360px)] lg:h-auto lg:aspect-[445/334] overflow-hidden">
                  <img
                    src={images["a-propos/ethos-visual.png"]}
                    alt="Architectural perspective symbolizing purpose and movement"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:hidden">
                  <ExpandSectionButton
                    expanded={showEthosDetails}
                    controlsId="ethos-manifesto-panel"
                    onToggle={() =>
                      toggleSection(showEthosDetails, setShowEthosDetails, "ethos-manifesto-panel")
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4B–4E. THE MANIFESTO, MISSION 2030, CORE VALUES & VALUE CODE */}
      <CollapsibleSection id="ethos-manifesto-panel" expanded={showEthosDetails}>
        <div className="w-full">
      {/* 4B. THE MANIFESTO : OUR GREEN IS BLUE. */}
      <section className="w-full pb-[clamp(48px,6.4vw,112px)]">
        <div className={CONTAINER}>
          <div className="pt-[clamp(24px,3.2vw,56px)]">
            <p className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(13px,1.1111vw,22px)] leading-[1.1] text-white mb-[clamp(12px,1.4vw,24px)]">
              Our Green Is Blue<sup className="text-[0.8em] ml-0.5 align-super">®</sup>
            </p>
            <h2 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(26px,2.7778vw,56px)] leading-[1.1] text-white mb-[clamp(24px,3.3vw,54px)]">
              The Manifesto
            </h2>

            <CroppedStreamVideo
              src="https://customer-nqls4utgv1ytiyat.cloudflarestream.com/1d389e83fb2d74eea3a16ad53295c292/iframe?muted=true&preload=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-nqls4utgv1ytiyat.cloudflarestream.com%2F1d389e83fb2d74eea3a16ad53295c292%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false"
              title="Our Green Is Blue — WAE Manifesto"
              paddingTop="56.25%"
              className="w-full h-[clamp(185px,49.4vw,320px)] md:h-auto md:aspect-[1227/489] bg-[#141414] mb-[clamp(28px,4.3vw,64px)]"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-[clamp(24px,4.5vw,84px)] font-['Inter_Tight',sans-serif] text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.38] text-[#AEAEAE]">
              <div className="space-y-4">
                <p>
                  We believe an enterprise should stand for something larger than the market it serves.
                </p>
                <p>
                  WAE exists because much of what the world accepts no longer makes sense. Water is
                  extracted, transported, packaged and discarded as though it were infinite. Products are
                  built to be replaced, not to last. Waste is managed only after it is created.
                  Sustainability is too often communicated better than it is engineered.
                </p>
                <p>We choose to question that order.</p>
                <p>
                  Our purpose is simple to be sustainable in everything we do and in every ambition we
                  pursue.
                </p>
              </div>

              <div className="space-y-4">
                <p>
                  For WAE, sustainability is not an ESG appendix.
                  <br />
                  It is an engineering constraint, an institutional ethic and an economic discipline.
                </p>
                <p>
                  It begins with water and extends to materials and energy. Carbon, water and resource use
                  must become measurable engineering variables, not abstract environmental goals.
                </p>
                <p>
                  Markets validate relevance, but they should never limit our curiosity. We want WAE to
                  stay entrepreneurial enough to explore what has no market yet, rigorous enough to
                  separate evidence from fashion, and restless enough to move into the territory ahead.
                </p>
              </div>

              <div className="space-y-4">
                <p>
                  Our six hands carry that responsibility:{" "}
                  <span className="text-white font-bold">
                    People, Planet, Profit, Integrity, Identity and Ingenuity.
                  </span>
                  <br />
                  They are six connected forces within one sustainable system.
                </p>
                <p className="text-white font-bold">Six is the first perfect number.</p>
                <p>
                  The world is not. That is why the work matters.
                  <br />
                  We will measure progress not only by what we sell, but by what we conserve, recover,
                  eliminate and regenerate.
                </p>
                <p>
                  Science before slogans. Engineering before claims. Evidence before applause. Purpose
                  before profit.
                  <br />
                  <span className="text-white">This is WAE.</span>{" "}
                  <span className="text-white font-bold">Our Green Is Blue.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4C. MISSION 2030 : MAKE LINEAR WATER OBSOLETE */}
      <section className="w-full pb-[clamp(48px,6.4vw,112px)]">
        <div className={CONTAINER}>
          <RightAlignedDivider />
          <div className="pt-[clamp(44px,6.4vw,92px)] grid grid-cols-1 lg:grid-cols-3 gap-[clamp(28px,4.5vw,84px)] items-stretch font-['Inter_Tight',sans-serif]">
            <div className="flex flex-col justify-start gap-[clamp(24px,5vw,73px)]">
              <h2 className="font-normal text-[clamp(26px,2.7778vw,56px)] leading-[1.1] text-white">
                Mission 2030 :
                <br />
                Make Linear Water
                <br />
                Obsolete
              </h2>
              <p className="font-normal text-[clamp(16px,1.3889vw,28px)] leading-[1.35] text-white max-w-[360px]">
                By 2030, wherever WAE intervenes, water should no longer be a linear resource.
              </p>
            </div>

            <div className="w-full max-w-[clamp(280px,87.8vw,440px)] lg:max-w-none aspect-[383/479] overflow-hidden bg-[#141414]">
              <img
                src={images["a-propos/mission-2030-visual.png"]}
                alt="Engineer overlooking circular water treatment reservoir at sunrise"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-8">
              <ul className="list-disc pl-5 space-y-2.5 font-medium text-[clamp(15px,1.25vw,25px)] leading-[1.3] text-white">
                {MISSION_2030_POINTS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <p className="font-normal text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.38] text-[#AEAEAE]">
                We aim to replace the take–treat–use–discard model with water systems that are local,
                circular, low-carbon and digitally accountable. This means building products and
                infrastructure that reduce freshwater dependency, help clients lower their Scope 3
                emissions, eliminate avoidable plastic packaging, maximise recovery and move steadily
                towards Carbon Neutral Water.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4D. CORE VALUES */}
      <section className="w-full pb-[clamp(48px,6.4vw,112px)]">
        <div className={CONTAINER}>
          <RightAlignedDivider />
          <div className="pt-[clamp(44px,5.6vw,81px)] font-['Inter_Tight',sans-serif]">
            <p className="font-normal text-[clamp(13px,1.1111vw,22px)] leading-[1.1] text-white mb-[clamp(14px,2vw,32px)]">
              Core Values
            </p>
            <h2 className="font-normal text-[clamp(26px,2.7778vw,56px)] leading-[1.1] text-white max-w-[clamp(320px,68.6806vw,1385px)] mb-[clamp(40px,8.5vw,132px)]">
              WAE&apos;s values are the principles by which we engineer, decide, collaborate and grow.
            </h2>

            <CoreValuesGrid items={CORE_VALUES_ROW_1} className="mb-[clamp(40px,6vw,94px)]" />
            <CoreValuesGrid items={CORE_VALUES_ROW_2} />
          </div>
        </div>
      </section>

      {/* 4E. THE VALUE CODE */}
      <section className="w-full pb-[clamp(48px,6.4vw,112px)]">
        <div className={CONTAINER}>
          <RightAlignedDivider />
          <div className="pt-[clamp(44px,6vw,88px)] grid grid-cols-1 lg:grid-cols-3 gap-[clamp(28px,4.5vw,84px)] items-start font-['Inter_Tight',sans-serif]">
            <div>
              <h2 className="font-medium text-[clamp(26px,2.7778vw,56px)] leading-[1.1] text-white">
                The
                <br />
                Value Code
              </h2>
            </div>

            <div>
              <div className="space-y-1 font-bold text-[clamp(20px,2.0833vw,42px)] leading-[1.3] text-[#AEAEAE]">
                {VALUE_CODE_LINES.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <p className="mt-[clamp(18px,2vw,32px)] italic font-normal text-[clamp(13px,0.9722vw,18px)] leading-[1.3] text-white">
                Six values. One institutional character.
              </p>
            </div>

            <div className="w-full h-[clamp(210px,69vw,360px)] lg:h-auto lg:aspect-[355/279] overflow-hidden bg-[#141414]">
              <img
                src={images["a-propos/value-code-visual.png"]}
                alt="Circular water reservoir nestled among forested mountains at sunrise"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
        </div>
      </CollapsibleSection>

      {/* 5. THE ACTIVIST ENTERPRISE */}
      <section className="w-full pb-[clamp(48px,6.3889vw,112px)]">
        <div className={CONTAINER}>
          <div className="border-t border-white/30 pt-[clamp(48px,6.3889vw,112px)]">
            <div className="flex flex-col lg:flex-row lg:items-stretch lg:justify-between gap-8 lg:gap-[clamp(32px,4.1667vw,76px)]">
              <div className="flex flex-col justify-between gap-8 lg:max-w-[clamp(360px,35.1389vw,680px)]">
                <div>
                  <h2 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(26px,2.7778vw,56px)] leading-[1.2] text-white mb-[clamp(24px,3.3333vw,54px)]">
                    The Activist Enterprise
                  </h2>
                  <div className="space-y-4 font-['Inter_Tight',sans-serif] text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.35] text-[#AEAEAE]">
                    <p>
                      In contemporary organisational discourse, the notion of corporate activism has evolved
                      beyond episodic advocacy or reputational positioning. It now represents a structured,
                      values-driven commitment by enterprises to actively participate in shaping social,
                      environmental, economic, and institutional outcomes.
                    </p>
                    <p>
                      Within this paradigm, WAE positions itself as an activist company not in the sense of
                      ideological alignment or performative engagement, but as an organisation that recognises
                      its agency, responsibility, and influence within the broader ecosystem in which it
                      operates.
                    </p>
                  </div>
                </div>

                <div>
                  <DarkActionButton href="/activism">Know More</DarkActionButton>
                </div>
              </div>

              <div className="w-full h-[clamp(190px,52vw,360px)] lg:h-auto lg:w-[clamp(420px,45.6944vw,1096px)] lg:self-start shrink-0 lg:aspect-[658/430] bg-black overflow-hidden">
                <iframe
                  src="https://www.youtube.com/embed/l7fKwtk7G0Q?rel=0"
                  title="The Activist Enterprise — WAE"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. THE MAKING : MAKE IN INDIA */}
      <section className="w-full pb-[clamp(48px,14vw,80px)] md:pb-[clamp(64px,6.3889vw,112px)]">
        <div className={CONTAINER}>
          <div className="border-t border-white/30 pt-[clamp(48px,14vw,80px)] md:pt-[clamp(64px,6.3889vw,112px)]">
            <p className="font-['Manrope',sans-serif] text-[clamp(13px,3.5vw,16px)] md:text-[clamp(14px,1.1111vw,20px)] leading-[1.1] text-white mb-[clamp(18px,5.5vw,26px)]">
              The making
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(28px,8vw,44px)] lg:gap-12 pb-[clamp(48px,14vw,80px)] md:pb-[clamp(64px,6.3889vw,112px)]">
              <div className="lg:col-span-4 flex flex-col justify-between gap-[clamp(28px,8vw,40px)]">
                <h2 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(24px,7.1vw,34px)] md:text-[clamp(28px,2.7778vw,52px)] leading-[1.1] text-white">
                  Make in India
                  <br />
                  <span className="block whitespace-nowrap text-[clamp(19px,6.2vw,32px)] lg:inline lg:whitespace-normal lg:text-[clamp(28px,2.7778vw,52px)]">
                    Measured against <br className="hidden lg:inline" />
                    the world.
                  </span>
                </h2>
                <div className="w-[clamp(170px,53.4vw,242px)] md:w-[clamp(190px,16.8056vw,280px)] aspect-[242/121]">
                  <img
                    src={images["a-propos/make-in-india-badge.png"]}
                    alt="Make in India"
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-4 space-y-[clamp(12px,3.8vw,18px)] font-['Inter_Tight',sans-serif] text-[clamp(13px,3.5vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.35] text-[#AEAEAE]">
                <p>
                  For WAE, Make in India is not merely about the geography of manufacture; it is about
                  engineering sovereignty—the capability to conceptualise, design, manufacture, digitise and
                  continuously improve technologies within an indigenous industrial ecosystem.
                </p>
                <p>
                  Our manufacturing philosophy is rooted in materials intelligence, precision engineering and
                  durability. WAE consciously privileges metals over plastics, employing stainless steel,
                  engineered alloys and high-integrity materials wherever technically appropriate. The
                  objective is to move beyond short-lifecycle polymeric architectures towards products
                  designed for structural longevity, reparability, recyclability and circular material
                  recovery.
                </p>
                <p>
                  This physical engineering philosophy is increasingly integrated with Industry 4.0
                  architecture. CAD/CAE-led product development, CNC fabrication, robotic and precision
                  manufacturing, sensorisation, embedded controls, industrial IoT, machine connectivity, data
                  acquisition and AI-enabled analytics are progressively converging across WAE’s manufacturing
                  and product platforms. Digital traceability and lifecycle intelligence allow equipment to
                  evolve from static
                </p>
              </div>

              <div className="lg:col-span-4 space-y-[clamp(12px,3.8vw,18px)] font-['Inter_Tight',sans-serif] text-[clamp(13px,3.5vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.35] text-[#AEAEAE]">
                <p>hardware into connected, measurable and continuously optimisable assets.</p>
                <p>
                  Across water purification, hydration, dispensing, bottling and process systems, WAE
                  integrates mechanical engineering, electronics, instrumentation, automation, software and
                  manufacturing science within a unified technology stack.
                </p>
                <p>
                  For WAE, localisation does not mean reproducing imported technology domestically. It means
                  building the intellectual and industrial capability to engineer differently, manufacture
                  intelligently and continuously advance the technology itself.
                </p>
                <p>
                  This convergence enables WAE to retain greater control across the technology lifecycle,
                  from material selection and component development to manufacturing, connectivity and
                  performance optimisation. By integrating physical engineering with digital intelligence, WAE
                  builds systems that are not only manufactured in India, but engineered to evolve, adapt and
                  deliver lasting value.
                </p>
                <p className="text-white font-bold">
                  Made in India. Engineered in metal. Connected by intelligence. Built to endure.
                </p>
              </div>
            </div>

            <div>
              <div
                style={{ position: "relative", paddingTop: "50%" }}
                className="mb-[clamp(32px,8vw,48px)] md:mb-[clamp(44px,4.3vw,62px)] bg-[#141414]"
              >
                <iframe
                  src="https://customer-nqls4utgv1ytiyat.cloudflarestream.com/a48c112603e5fd423da34aa53181b67e/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-nqls4utgv1ytiyat.cloudflarestream.com%2Fa48c112603e5fd423da34aa53181b67e%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false"
                  title="WAE precision metal manufacturing facility"
                  style={{ border: "none", position: "absolute", top: 0, left: 0, height: "100%", width: "100%" }}
                  allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                  allowFullScreen={true}
                />
              </div>

              <p className="font-['Inter_Tight',sans-serif] font-medium text-[clamp(18px,5.1vw,28px)] md:text-[clamp(28px,2.7778vw,52px)] leading-[1.2] text-right text-[#AEAEAE99]">
                “WAE was built as an activist <span className="text-white">organisation</span>, not a
                product company. That origin shapes everything: material choices, partnerships, pricing
                philosophy, and where we deploy.
                <br />
                <br />
                It is not <span className="text-white">positioning</span>.
                <br />
                It is <span className="text-white">structure</span>.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. THE COLLECTIVE & LEADERSHIP */}
      <section className="w-full pb-[clamp(48px,14vw,80px)] md:pb-[clamp(64px,6.3889vw,112px)]">
        <div className={CONTAINER}>
          <div className="border-t border-white/30 pt-[clamp(48px,14vw,80px)] md:pt-[clamp(64px,6.3889vw,112px)]">
            {/* Collective Intro */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(28px,8vw,44px)] pb-[clamp(44px,12vw,64px)] md:pb-20">
              <div className="lg:col-span-5 flex flex-col items-start">
                <p className="font-['Inter_Tight',sans-serif] text-[clamp(13px,3.5vw,16px)] md:text-[clamp(14px,1.1111vw,20px)] leading-[1.1] text-white mb-[clamp(14px,4vw,20px)]">
                  The Collective
                </p>
                <h2 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(18px,5.8vw,28px)] md:text-[clamp(28px,2.7778vw,52px)] leading-[1.1] text-white mb-[clamp(24px,8vw,40px)] whitespace-nowrap md:whitespace-normal">
                  Different minds. <br className="hidden md:inline" />
                  One purpose.
                </h2>
                <DarkActionButton href="/careers">Join Team</DarkActionButton>
              </div>

              <div className="lg:col-span-7 border-b border-white/30 pb-[clamp(32px,9vw,48px)] grid grid-cols-1 md:grid-cols-2 gap-[clamp(20px,6vw,32px)] md:gap-12 font-['Manrope',sans-serif] text-[clamp(13px,3.5vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.4] text-[#AEAEAE]">
                <div className="space-y-4">
                  <p>
                    WAE is not organised around people who simply work together. It is built around people who
                    think, question and create together. The Collectives bring together engineers, designers,
                    scientists, technologists, makers, operators, strategists and storytellers—distinct
                    disciplines connected by a common instinct to challenge the status quo.
                  </p>
                  <p>
                    We believe consequential ideas rarely emerge from silos. They are created at the
                    intersections—where engineering meets ecology, manufacturing meets digital intelligence,
                    science meets design, and
                  </p>
                </div>
                <div className="space-y-4">
                  <p>individual expertise becomes collective capability.</p>
                  <p>
                    What holds WAE together is therefore more than hierarchy or function. It is a shared
                    architecture of curiosity, competence, responsibility and purpose.
                  </p>
                  <p className="text-white font-bold">
                    Different minds. Different disciplines. One continuum of thought.
                  </p>
                  <p>
                    Because the most enduring systems are never engineered by individuals alone.
                    <br />
                    They are engineered collectively.
                  </p>
                </div>
              </div>
            </div>

            {/* The Founder */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(28px,8vw,48px)] items-start pb-[clamp(44px,12vw,64px)] md:pb-[clamp(64px,6.3889vw,112px)]">
              <div className="lg:col-span-5">
                <div className="relative w-full max-w-[clamp(280px,87.8vw,458px)] lg:max-w-none aspect-[458/709] bg-white overflow-hidden">
                  <img
                    src={images["a-propos/founder-vikram-joshe.png"]}
                    alt="A. Vikram Joshe, Managing Director & CEO of WAE"
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 px-[clamp(20px,8.1vw,56px)] pb-[clamp(20px,7vw,36px)] pt-[clamp(96px,32vw,160px)]"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(15, 15, 15, 1) 100%)",
                    }}
                  >
                    <h3 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(20px,6.1vw,32px)] md:text-[clamp(24px,2.2222vw,36px)] leading-[1.1] text-white">
                      A. Vikram Joshe
                    </h3>
                    <p className="mt-[clamp(6px,2.5vw,12px)] font-['Manrope',sans-serif] font-normal text-[clamp(13px,3.8vw,18px)] md:text-[clamp(15px,1.25vw,20px)] leading-[1.1] text-[#AEAEAE]">
                      Managing Director &amp; CEO
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between h-full">
                <div className="flex items-start justify-between gap-4 mb-[clamp(36px,12vw,64px)] md:mb-28">
                  <div>
                    <h3 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(24px,7.1vw,34px)] md:text-[clamp(28px,2.7778vw,52px)] leading-[1.1] text-white">
                      The Founder
                    </h3>
                    <p className="mt-[clamp(10px,3vw,16px)] font-['Manrope',sans-serif] font-normal text-[clamp(14px,4vw,18px)] md:text-[clamp(15px,1.25vw,20px)] leading-[1.1] text-[#AEAEAE]">
                      The Territory Ahead
                    </p>
                  </div>
                  <LinkedInBadge
                    href="https://www.linkedin.com/in/avikramjoshie/"
                    name="A. Vikram Joshe"
                    size="md"
                  />
                </div>

                <div className="border-b border-white/30 pb-[clamp(36px,11vw,56px)] md:pb-20">
                  <p className="font-['Manrope',sans-serif] font-bold text-[clamp(15px,4.3vw,20px)] md:text-[clamp(17px,1.3889vw,24px)] leading-[1.3] text-white mb-[clamp(22px,7vw,36px)]">
                    Mark Twain ends Huckleberry Finn with an irresistible instinct: “to light out for the
                    Territory ahead of the rest.” I have always found something profoundly entrepreneurial in
                    that thought—the willingness to leave the familiar before certainty has arrived. That, in
                    many ways, is how I see WAE.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(20px,6vw,32px)] md:gap-12 font-['Manrope',sans-serif] text-[clamp(13px,3.5vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.4] text-[#AEAEAE]">
                    <div className="space-y-4">
                      <p>
                        Our territory ahead is not geographic. It lies at the unexplored intersections of
                        water, materials, climate science, engineering, manufacturing and digital
                        intelligence—where convention begins to lose its authority and better possibilities
                        emerge. We do not want WAE to become an enterprise that merely responds to markets.
                        Markets invariably describe what is already visible. Science allows us to investigate
                        what is not.
                      </p>
                      <p>
                        Our purpose therefore remains our compass: to be sustainable in everything we do and
                        every ambition we pursue. That means questioning disposability when permanence can be
                        engineered. Transporting water when it can be purified in situ. Discharging resources
                        when they can be recovered.
                      </p>
                    </div>
                    <div className="space-y-4">
                      <p>
                        Choosing plastic when metal can endure. Accepting linear systems when circular ones
                        can be designed.
                      </p>
                      <p>
                        For us, sustainability is not the territory we occupy for commercial advantage. It is
                        the direction in which we choose to travel. Profit must follow as the reward for
                        meaningful endeavour, not become the reason for it. WAE should remain curious enough
                        to venture beyond the obvious, scientific enough to distinguish possibility from
                        rhetoric, and entrepreneurial enough to turn possibility into consequence.
                      </p>
                      <p className="text-white font-bold">
                        There will always be territory ahead.
                        <br />
                        Our obligation is to keep lighting out for it.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <TeamCollectiveSection />
      </section>

      {/* 9. THE CODE : THE ARCHITECTURE OF RESPONSIBILITY */}
      <section className="w-full pb-[clamp(56px,15vw,88px)] md:pb-[clamp(88px,9.0278vw,150px)]">
        <div className={CONTAINER}>
          <div className="border-t border-white/30 pt-[clamp(48px,14vw,80px)] md:pt-[clamp(64px,6.3889vw,112px)]">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_auto_minmax(0,4fr)] gap-[clamp(32px,9vw,48px)] lg:gap-0">
              <div className="lg:pr-[clamp(24px,2.7778vw,40px)] flex flex-col justify-between gap-[clamp(28px,8vw,48px)]">
                <div>
                  <p className="font-['Inter_Tight',sans-serif] text-[clamp(13px,3.5vw,16px)] md:text-[clamp(14px,1.1111vw,20px)] leading-[1.1] text-white mb-[clamp(14px,4vw,20px)]">
                    The Code
                  </p>
                  <h2 className="font-['Inter_Tight',sans-serif] font-normal text-[clamp(24px,7.1vw,34px)] md:text-[clamp(28px,2.7778vw,52px)] leading-[1.1] text-white">
                    The Architecture of Responsibility
                  </h2>
                </div>
                <p className="font-['Manrope',sans-serif] text-[clamp(13px,3.5vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.4] text-[#AEAEAE]">
                  Governance at WAE is the discipline through which purpose acquires accountability. It
                  defines how authority is exercised, decisions are challenged, risks are governed and
                  commitments are translated into measurable action. Our approach integrates ethical
                  leadership, transparent oversight,
                </p>
              </div>

              <div className="lg:pr-[clamp(24px,3.3333vw,48px)]">
                <div className="w-full max-w-[clamp(280px,88vw,420px)] lg:max-w-none lg:w-[clamp(280px,26.6667vw,480px)] h-full flex flex-col justify-between gap-[clamp(28px,8vw,48px)]">
                  <div className="relative w-full aspect-[384/445] overflow-hidden">
                    <img
                      src={images["a-propos/the-code-visual.png"]}
                      alt="Classical philosopher statue representing ethical governance"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/35 pointer-events-none" />
                  </div>

                  <div className="w-full" style={{ containerType: "inline-size" }}>
                    <p className="font-['Inter_Tight',sans-serif] font-normal not-italic text-[8.3cqw] leading-none tracking-normal align-middle text-[#AEAEAE]">
                      <span className="whitespace-nowrap">
                        “If it is not <span className="text-white">right</span>, do not{" "}
                        <span className="text-white">do it</span>;
                      </span>
                      <br />
                      <span className="whitespace-nowrap">
                        if it is not <span className="text-white">true</span>, do not say it.”
                      </span>
                    </p>
                    <p className="mt-[clamp(16px,4.5vw,24px)] font-['Inter_Tight',sans-serif] font-medium text-[clamp(13px,3.5vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] text-white">
                      -Marcus Aurelius, Meditations, XII.17
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:border-l lg:border-white/30 lg:pl-[clamp(24px,3.3333vw,48px)] space-y-[clamp(12px,3.8vw,18px)] font-['Manrope',sans-serif] text-[clamp(13px,3.5vw,15px)] md:text-[clamp(13px,0.9722vw,18px)] leading-[1.45] md:leading-[1.4] text-[#AEAEAE]">
                <p>
                  regulatory discipline, stakeholder responsibility and long-term stewardship ensuring that
                  growth never outruns accountability.
                </p>
                <p>
                  At WAE, values are meaningful only when they survive contact with decisions. The Code is
                  where our institutional philosophy becomes operational, translated into policies, standards,
                  responsibilities and behavioural expectations that govern how we work, engineer, procure,
                  employ, collaborate and grow.
                </p>
                <p>
                  For us, governance is not bureaucracy around enterprise. It is the architecture that allows
                  an institution to remain credible as it scales. Our policies therefore do more than define
                  what is permitted.
                </p>
                <p>
                  They establish what WAE considers responsible, defensible and institutionally consistent
                  from water stewardship and material choices to workplace conduct, ethical sourcing,
                  information governance, safety and accountability.
                </p>
                <p>
                  Standards should not merely constrain behaviour; they should elevate it. Because culture may
                  begin with belief, but institutions endure through systems.
                </p>
                <p>
                  The Code is where WAE’s principles acquire structure and where responsibility becomes
                  non-negotiable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default ProfilePage
