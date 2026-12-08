import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ProductListingClient from "./ClientPage"
import { CATEGORIES } from "@/data/products"

const productSEO = {
    bluwae: {
        title: "Commercial Water Purifier for Offices | BLUWAE by WAE",
        description: "Find a commercial water purifier for your office, school or hotel. BLUWAE brings RO purification and drinking water stations together for everyday use.",
        keywords: "Hydration & Drinking water solutions, BLUWAE water stations & Purification"
    },
    trublu: {
        title: "Water Dispenser for Office & Workplaces | TRUBLU by WAE",
        description: "Find the right water dispenser for your office. TRUBLU offers hot and cold water dispensers, including countertop and filtered options for your workplace.",
        keywords: "Water Cooler & Premium Dispenser"
    },
    zvr: {
        title: "Drinking Water Fountain for Schools & Offices | ZVR",
        description: "Give people a place to drink and refill at school, at work or in shared spaces. ZVR drinking water fountains offer a practical solution for your premises.",
        keywords: "Drinking water fountain , Bottle filling station "
    },
    watermatic: {
        title: "Drinking Water Taps & Sensor Taps | WATERMATIC by WAE",
        description: "Make drinking water easier to access with WATERMATIC. Find a drinking water tap or sensor water tap for your office, with touchless options in the range.",
        keywords: "Touchless Operation, Smart Faucets"
    },
    "glass-bottling": {
        title: "Glass Bottling Plants for Hotels & Hospitality | WAE",
        description: "Serve water in reusable glass bottles with a WAE glass bottling plant. Find in-house washing, filling and sealing systems for hotels and hospitality venues.",
        keywords: "Glass bottling plant, In-House Glass Bottling, Sustainable Hydration"
    },
    pus: {
        title: "Public Utility Systems | Hydration Infrastructure",
        description: "Discover premium public hydration systems designed for institutions, workplaces, and high-footfall environments.",
        keywords: "Workplaces, Public Utilities, Hydration Infrastructure"
    },
    waeau: {
        title: "Public Utility Systems | Hydration Infrastructure",
        description: "Discover premium public hydration systems designed for institutions, workplaces, and high-footfall environments.",
        keywords: "Workplaces, Public Utilities, Hydration Infrastructure"
    }
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
    const resolvedParams = await params;
    const category = resolvedParams.category;
    const canonicalUrl = `https://www.waecorp.com/portfolio/${category}`;
    
    if (category && typeof category === 'string' && productSEO[category.toLowerCase() as keyof typeof productSEO]) {
        const seo = productSEO[category.toLowerCase() as keyof typeof productSEO];
        const isPus = category.toLowerCase() === 'pus' || category.toLowerCase() === 'waeau';
        return {
            title: seo.title,
            description: seo.description,
            keywords: seo.keywords,
            alternates: {
                canonical: canonicalUrl,
            },
            ...(isPus ? { robots: { index: false, follow: false } } : {}),
            openGraph: {
                type: "website",
                url: canonicalUrl,
                title: seo.title,
                description: seo.description,
                images: [
                    {
                        url: "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/76c51a3d-e466-4a10-0f41-c45ef7537a00/public",
                        width: 1200,
                        height: 630,
                        alt: seo.title,
                    }
                ]
            },
            twitter: {
                card: "summary_large_image",
                title: seo.title,
                description: seo.description,
                images: ["https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/76c51a3d-e466-4a10-0f41-c45ef7537a00/public"],
            }
        }
    }

    const rawCat = category ? decodeURIComponent(category).trim() : '';
    const currentCategory = CATEGORIES[rawCat] || CATEGORIES[rawCat.toLowerCase()];
    if (!currentCategory) {
        return {
            title: "Page Not Found | WAE",
            robots: { index: false, follow: true },
        };
    }

    const catTitle = currentCategory?.title?.trim() ? `${currentCategory.title.trim()} | WAE` : "Portfolio | WAE";
    const catDescription = currentCategory?.description?.trim() || "Explore WAE's purpose-led products and solutions.";
    const catImage = currentCategory?.imageUrl?.trim() || "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/76c51a3d-e466-4a10-0f41-c45ef7537a00/public";

    return {
        title: catTitle,
        description: catDescription,
        keywords: currentCategory ? `${currentCategory.title.trim()}, Portfolio, Products, WAE` : "Portfolio, Products, WAE",
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            type: "website",
            url: canonicalUrl,
            title: catTitle,
            description: catDescription,
            images: [
                {
                    url: catImage,
                    width: 1200,
                    height: 630,
                    alt: catTitle,
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            title: catTitle,
            description: catDescription,
            images: [catImage],
        }
    }
}

export default async function PortfolioCategoryPage({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const rawCat = category ? decodeURIComponent(category).trim() : '';
    const currentCategory = CATEGORIES[rawCat] || CATEGORIES[rawCat.toLowerCase()];
    if (!currentCategory) {
        notFound();
    }

    const categoryTitle = productSEO[category?.toLowerCase() as keyof typeof productSEO]?.title?.split('|')[0]?.trim() || currentCategory.title || (category ? category.toUpperCase() : 'Category');
    const canonicalUrl = `https://www.waecorp.com/portfolio/${category}`;

    const breadcrumbsSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.waecorp.com"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Portfolio",
                "item": "https://www.waecorp.com/portfolio"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": categoryTitle,
                "item": canonicalUrl
            }
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
            />
            <ProductListingClient categoryData={currentCategory} />
        </>
    );
}
