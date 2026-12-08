import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ProductDescriptionPageClient from "./ClientPage"
import { CATEGORIES, PRODUCTS } from "@/data/products"

const productSEO = {
    "var": {
        title: "VAR Drinking Water Station | WAE | WAE Water Solutions",
        description: "Explore VAR from the BLUWAE range of commercial drinking water stations. Discover the product design, technical details and options for your premises.",
        keywords: "Sterilization and sustainable solution"
    },
    "enki": {
        title: "ENKI Drinking Water Station | WAE | WAE Water Solutions",
        description: "Explore ENKI from the BLUWAE range of commercial drinking water stations. Discover the product design, technical details and options for your premises.",
        keywords: "Advance purification and premium hydration"
    },
    "pos": {
        title: "POS Drinking Water Station | WAE | WAE Water Solutions",
        description: "Explore POS from the BLUWAE range of commercial drinking water stations. Discover the product design, technical details and options for your premises.",
        keywords: "Premium Hydration Solution"
    },
    "rom": {
        title: "ROM Grande Drinking Water Station | WAE | WAE India",
        description: "Explore ROM Grande from the BLUWAE range of commercial drinking water stations. Discover the product design, technical details and options for your premises.",
        keywords: "Hydration and purification"
    },
    "reva": {
        title: "REVA Drinking Water Station | WAE | WAE Water Solutions",
        description: "Explore REVA from the BLUWAE range of commercial drinking water stations. Discover the product design, technical details and options for your premises.",
        keywords: "Advance hygiene and enduring performancve"
    },
    "assistflow": {
        title: "ASSISTFLOW Drinking Water Station | WAE | WAE India",
        description: "Explore ASSISTFLOW from the BLUWAE range of commercial drinking water stations. Discover the product design, technical details and options for your premises.",
        keywords: "Intelligent Hydration, ASSISTFLOW"
    },
    "venus": {
        title: "VENUS Drinking Water Station | WAE | WAE Water Solutions",
        description: "Explore VENUS from the BLUWAE range of commercial drinking water stations. Discover the product design, technical details and options for your premises.",
        keywords: "Intelligent purifivcation, Sustainable performance"
    },
    "gsp": {
        title: "GSP Drinking Water Station | WAE | WAE Water Solutions",
        description: "Explore GSP from the BLUWAE range of commercial drinking water stations. Discover the product design, technical details and options for your premises.",
        keywords: "Premium Protection for modern Places"
    },
    "var c.t": {
        title: "VAR CT Drinking Water Station | WAE | WAE Water Solutions",
        description: "Explore VAR CT from the BLUWAE range of commercial drinking water stations. Discover the product design, technical details and options for your premises.",
        keywords: "smart purification and hygenic hydration"
    },
    "enki c.t": {
        title: "ENKI CT Drinking Water Station | WAE | WAE Water Solutions",
        description: "Explore ENKI CT from the BLUWAE range of commercial drinking water stations. Discover the product design, technical details and options for your premises.",
        keywords: "Countertop Drinking Water Station"
    },
    "rom c.t": {
        title: "ROM CT Drinking Water Station | WAE | WAE Water Solutions",
        description: "Explore ROM CT from the BLUWAE range of commercial drinking water stations. Discover the product design, technical details and options for your premises.",
        keywords: "Countertop Water Station"
    },
    "alfa": {
        title: "ALFA Office Water Dispenser | WAE | WAE Water Solutions",
        description: "Explore the ALFA water dispenser from TRUBLU by WAE. Review design, specifications and available configurations to assess its suitability for your workspace.",
        keywords: "Hygenic , Hydration with advance cooling"
    },
    "alfa c.t": {
        title: "ALFA CT Office Water Dispenser | WAE | WAE Water Solutions",
        description: "Explore the ALFA CT water dispenser from TRUBLU by WAE. Review design, specifications and available configurations to assess its suitability for your workspace.",
        keywords: "Water Cooler with Dispenser, For Modern WEorkplaces"
    },
    "aenon": {
        title: "AENON Office Water Dispenser | WAE | WAE Water Solutions",
        description: "Explore the AENON water dispenser from TRUBLU by WAE. Review design, specifications and available configurations to assess its suitability for your workspace.",
        keywords: "Touchless, Hygience and High Capacity Hudration"
    },
    "yami": {
        title: "YAMI Office Water Dispenser | WAE | WAE Water Solutions",
        description: "Explore the YAMI water dispenser from TRUBLU by WAE. Review design, specifications and available configurations to assess its suitability for your workspace.",
        keywords: "water cooler with dispenser, Enrichment Option"
    },
    "aurela": {
        title: "AURELLA Office Water Dispenser | WAE | WAE Water Solutions",
        description: "Explore the AURELLA water dispenser from TRUBLU by WAE. Review design, specifications and available configurations to assess its suitability for your workspace.",
        keywords: "Water Dispenser, IoT Engineered, Cooling with dispenseing"
    },
    "lagoon": {
        title: "LAGOON Office Water Dispenser | WAE | WAE Water Solutions",
        description: "Explore the LAGOON water dispenser from TRUBLU by WAE. Review design, specifications and available configurations to assess its suitability for your workspace.",
        keywords: "Sustainable Water Cooler Solutions"
    },
    "epsilon": {
        title: "EPSILON Office Water Dispenser | WAE | WAE Water Solutions",
        description: "Explore the EPSILON water dispenser from TRUBLU by WAE. Review design, specifications and available configurations to assess its suitability for your workspace.",
        keywords: "RO, Purification, Touchless Hydration"
    },
    "plusultra": {
        title: "PLUS ULTRA Drinking Water Fountain | WAE | WAE India",
        description: "Discover PLUS ULTRA from the ZVR drinking water fountain range. Explore the model, technical specifications and installation requirements for your premises.",
        keywords: "Drinking water fountain with bottle filler"
    },
    "nt01": {
        title: "NT01 Drinking Water Fountain | WAE | WAE Water Solutions",
        description: "Discover the NT01 drinking water fountain from the ZVR collection. See model details, available configurations and practical considerations for your premises.",
        keywords: "Bottle filling station for modern public environments"
    },
    "aquallence": {
        title: "AQUALLENCE Drinking Water Fountain | WAE | WAE India",
        description: "Meet AQUALLENCE, a drinking water fountain in the ZVR collection by WAE. For teams and facilities Explore the available options and find a suitable fit.",
        keywords: "Wall Mount Station, Cold, hot, Ambient"
    },
    "mosses": {
        title: "MOSES Drinking Water Tap | WAE | WAE Water Solutions",
        description: "Explore the MOSES drinking water tap from WATERMATIC by WAE. Check the product design, technical details and installation considerations for your workplace.",
        keywords: "Drinking water taps for modern workplaces"
    },
    "touch": {
        title: "TOUCH Drinking Water Tap | WAE | WAE Water Solutions",
        description: "Explore the TOUCH drinking water tap from WATERMATIC by WAE. Check the product design, technical details and installation considerations for your workplace.",
        keywords: "Hygenic Dispensing , Hotels, Restaurants"
    },
    "piper": {
        title: "PIPER Drinking Water Tap | WAE | WAE Water Solutions",
        description: "Explore the PIPER drinking water tap from WATERMATIC by WAE. Check the product design, technical details and installation considerations for your workplace.",
        keywords: "Smart Water Faucet with sustainable stainless steel"
    },
    "trx. tl": {
        title: "TRX.TL | Sensor Water Tap System",
        description: "Commercial water faucet with sensor-based operation, UV-C sterilization and premium stainless steel construction.",
        keywords: "Commercial drinking water Faucets"
    },
    "hkn": {
        title: "HKN Drinking Water Tap | WAE | WAE Water Solutions",
        description: "Explore the HKN drinking water tap from WATERMATIC by WAE. Check the product design, technical details and installation considerations for your workplace.",
        keywords: "Stainless Steel Construction For Offices"
    },
    "led uv.c": {
        title: "LED UV-C Drinking Water Tap | WAE | WAE Water Solutions",
        description: "Explore the LED UV-C drinking water tap from WATERMATIC by WAE. Check the product design, technical details and installation considerations for your workplace.",
        keywords: "Premium Water Dispensing with UV-C Protection"
    },
    "prism": {
        title: "PRISM Under-Counter Industrial RO Water Treatment Plant",
        description: "PRISM is an advanced Commercial RO Plant and Centralized Water Treatment system featuring invisible under-counter installation, continuous purification, LED UV-C sterilization, and universal compatibility.",
        keywords: "Centralized Water Treatment"
    },
    "numera uno": {
        title: "NUMERO UNO Premium RO Water Plant by WAEAUTO™",
        description: "Invisible in form yet powerful in performance, WAEAUTO™ NUMERO UNO is a next-generation Water Treatment Plant delivering intelligent purification, effortless compatibility, and reliable Centralized Water Treatment.",
        keywords: "Next Generation Treatment Plant"
    },
    "bluebox": {
        title: "BLUEBOX™ Industrial Purification & RO Water System",
        description: "BLUEBOX™ Series is a high-performance Industrial RO Plant engineered for commercial and institutional applications, delivering advanced water treatment, up to 99% contaminant removal, and customized Zero Liquid Discharge solutions.",
        keywords: "Advanced water Treatment, Industrial RO Plant"
    },
    "primus": {
        title: "PRIMUS Glass Bottling System | WAE | WAE Water Solutions",
        description: "Explore the PRIMUS glass bottling system by WAE. Review its design, available specifications and potential use in an on-site reusable bottle service. Learn how.",
        keywords: "Sustainable Bottling Solution, Premium Glass Bottling Plants"
    },
    "aquarius": {
        title: "AQUARIUS Series Glass Bottling System | WAE | WAE India",
        description: "Explore the AQUARIUS Series glass bottling system by WAE. Review its design, available specifications and potential use in an on-site reusable bottle service.",
        keywords: "Premium Glass Bottling Plant, Sustainable In House Production"
    },
    "quantm": {
        title: "QUANTM Glass Bottling System | WAE | WAE Water Solutions",
        description: "Explore the QUANTM glass bottling system by WAE. Review its design, available specifications and potential use in an on-site reusable bottle service. Learn how.",
        keywords: "In House Glass Bottling Plant, Automatic Glass Bottling Plant"
    },
    "spuilmeister": {
        title: "SPÜLMEISTER Glass Bottling System | WAE | WAE India",
        description: "Explore the SPÜLMEISTER glass bottling system by WAE. Review its design, available specifications and potential use in an on-site reusable bottle service.",
        keywords: "Moduler Bottle Cleaning Soluition, Satinless Steel Bottle Washer"
    },
    "subwasser": {
        title: "SÜẞWASSER Glass Bottling System | WAE | WAE Water Solutions",
        description: "Explore the SÜẞWASSER glass bottling system by WAE. Review its design, available specifications and potential use in an on-site reusable bottle service.",
        keywords: "Smart Water Station, Floor Standing Water Station"
    },
    "aquasmith": {
        title: "AQUASMITH™ Atmospheric Water Generator | Premium Water From Air System",
        description: "Engineered to create water from air, AQUASMITH™ combines atmospheric harvesting, intelligent purification, and elegant design to deliver exceptional hydration.",
        keywords: "Atmospheric water generator, Waterv From Air System,Smart Water Technology"
    },
    "indus": {
        title: "INDUS Drinking Water Tap | WAE | WAE Water Solutions",
        description: "Explore the INDUS drinking water tap from WATERMATIC by WAE. Check the product design, technical details and installation considerations for your workplace.",
        keywords: "ADA Compliant Water Faucet, Smart Drinking Water Faucet, Touchless Water Tap, INDUS"
    }
}

const slugAliases: Record<string, string> = {
    "sp-lmeister": "spuilmeister",
    "spiulmeister": "spuilmeister",
    "spulmeister": "spuilmeister",
    "s-wasser-mini": "subwasser",
    "susswasser": "subwasser",
    "subwasser-mini": "subwasser",
    "moses": "mosses",
    "led-uv-c": "led uv.c",
    "var-ct": "var c.t",
    "rom-ct": "rom c.t",
    "alfa-ct": "alfa c.t",
    "eno-ct": "enki c.t",
    "enki-ct": "enki c.t",
    "rom-grande": "rom",
    "var-series": "var",
    "alfa-100": "alfa",
    "aquarius-series": "aquarius",
    "aurella": "aurela",
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; product: string }> }): Promise<Metadata> {
    const resolvedParams = await params;
    const category = resolvedParams.category;
    const product = resolvedParams.product;

    const rawCat = category ? decodeURIComponent(category).trim() : "";
    const currentCategory = CATEGORIES[rawCat] || CATEGORIES[rawCat.toLowerCase()];

    const rawKey = product ? decodeURIComponent(product).toLowerCase().trim() : "";
    const aliasKey = slugAliases[rawKey] || rawKey;
    const productLookupKey = (rawKey === "spiulmeister" || rawKey === "spulmeister") ? "sp-lmeister" : rawKey;
    const productData =
        PRODUCTS[product] ||
        PRODUCTS[productLookupKey] ||
        PRODUCTS[rawKey] ||
        PRODUCTS[aliasKey] ||
        Object.values(PRODUCTS).find(p => p.id.toLowerCase() === rawKey || p.id.toLowerCase() === aliasKey);

    const belongsToCategory = Boolean(
        currentCategory &&
        productData &&
        currentCategory.products?.some((p) => p.id.toLowerCase() === productData.id.toLowerCase())
    );

    if (!currentCategory || !productData || productData.status === "Draft" || !belongsToCategory) {
        return {
            title: "Page Not Found | WAE",
            robots: { index: false, follow: true },
        };
    }

    const canonicalProductSlug = rawKey === "spiulmeister" ? productData.id : product;
    const canonicalUrl = `https://www.waecorp.com/portfolio/${category}/${canonicalProductSlug}`;

    let title = "Product Details | WAE";
    let description = "Explore detailed specifications and features of WAE products.";
    let keywords = "Product Details, WAE";

    if (product && typeof product === 'string') {
        const rawKey = product.toLowerCase().trim();
        const aliasKey = slugAliases[rawKey] || rawKey;

        // 1. Direct or alias match
        if (productSEO[aliasKey as keyof typeof productSEO]) {
            const seo = productSEO[aliasKey as keyof typeof productSEO];
            title = seo.title;
            description = seo.description;
            keywords = seo.keywords;
        } else if (productSEO[rawKey as keyof typeof productSEO]) {
            const seo = productSEO[rawKey as keyof typeof productSEO];
            title = seo.title;
            description = seo.description;
            keywords = seo.keywords;
        } else {
            // 3. Normalized punctuation match (e.g., "var-ct" -> "var ct" matching "var c.t")
            const normalizedProduct = aliasKey.replace(/[-.]/g, ' ').replace(/\s+/g, ' ').trim();
            const foundKey = Object.keys(productSEO).find(k => {
                const normalizedK = k.replace(/[-.]/g, ' ').replace(/\s+/g, ' ').trim();
                return normalizedProduct === normalizedK || normalizedProduct.includes(normalizedK) || normalizedK.includes(normalizedProduct);
            });

            if (foundKey) {
                const seo = productSEO[foundKey as keyof typeof productSEO];
                title = seo.title;
                description = seo.description;
                keywords = seo.keywords;
            }
        }
    }

    const ogImage = productData?.heroImage || productData?.images?.[0] || "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/76c51a3d-e466-4a10-0f41-c45ef7537a00/public";

    return {
        title,
        description,
        keywords,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            type: "website",
            url: canonicalUrl,
            title,
            description,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: title,
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [ogImage],
        }
    }
}

export default async function ProductDescriptionPage({ params }: { params: Promise<{ category: string; product: string }> }) {
    const resolvedParams = await params;
    const category = resolvedParams.category;
    const product = resolvedParams.product;

    const rawCat = category ? decodeURIComponent(category).trim() : '';
    const currentCategory = CATEGORIES[rawCat] || CATEGORIES[rawCat.toLowerCase()];

    const rawKey = product ? decodeURIComponent(product).toLowerCase().trim() : '';
    const aliasKey = slugAliases[rawKey] || rawKey;
    const productLookupKey = (rawKey === "spiulmeister" || rawKey === "spulmeister") ? "sp-lmeister" : rawKey;
    const seo = productSEO[aliasKey as keyof typeof productSEO] || productSEO[rawKey as keyof typeof productSEO];

    const currentProduct =
        PRODUCTS[product] ||
        PRODUCTS[productLookupKey] ||
        PRODUCTS[rawKey] ||
        PRODUCTS[aliasKey] ||
        Object.values(PRODUCTS).find(p => p.id.toLowerCase() === rawKey || p.id.toLowerCase() === aliasKey);

    const belongsToCategory = Boolean(
        currentCategory &&
        currentProduct &&
        currentCategory.products?.some((p) => p.id.toLowerCase() === currentProduct.id.toLowerCase())
    );

    if (!currentCategory || !currentProduct || currentProduct.status === "Draft" || !belongsToCategory) {
        notFound();
    }
    const productName = currentProduct?.name || (seo?.title ? seo.title.split('|')[0].trim() : (product ? product.toUpperCase() : 'Product'));
    const productDesc = seo?.description || currentProduct?.featuresList?.[0]?.description || "Explore sustainable drinking water systems by WAE.";
    const productImg = currentProduct?.images?.[0] || "https://imagedelivery.net/R9aLuI8McL_Ccm6jM8FkvA/ee8763d3-899e-45e6-10b2-d3da584da400/public";
    const canonicalProductSlug = rawKey === "spiulmeister" ? currentProduct.id : product;
    const canonicalUrl = `https://www.waecorp.com/portfolio/${category}/${canonicalProductSlug}`;

    const productSchema = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": productName,
        "description": productDesc,
        "image": currentProduct?.images && currentProduct.images.length > 0 ? currentProduct.images : [productImg],
        "brand": {
            "@type": "Brand",
            "name": "WAE"
        },
        "category": currentProduct?.categoryName || category,
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": canonicalUrl
        }
    };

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
                "name": (currentProduct?.categoryName || category).toUpperCase(),
                "item": `https://www.waecorp.com/portfolio/${category}`
            },
            {
                "@type": "ListItem",
                "position": 4,
                "name": productName,
                "item": canonicalUrl
            }
        ]
    };

    const relatedProducts = Object.values(PRODUCTS)
        .filter(
            (p) =>
                p.id !== currentProduct.id &&
                p.status !== "Draft" &&
                p.categoryName?.toLowerCase().replace(" series", "") ===
                    currentProduct.categoryName?.toLowerCase().replace(" series", "")
        )
        .slice(0, 3);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
            />
            <ProductDescriptionPageClient
                categoryData={{ id: currentCategory.id, title: currentCategory.title }}
                productData={currentProduct}
                relatedProducts={relatedProducts}
            />
        </>
    );
}
