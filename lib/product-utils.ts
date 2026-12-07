import { CATEGORIES, PRODUCTS, ProductDetails } from "@/data/products";

/**
 * Resolves the category ID (e.g. 'bluwae', 'trublu', etc.) for a given product ID.
 */
export function getProductCategory(productId: string): string {
  if (!productId) return "bluwae";
  const normalizedId = productId.toLowerCase();

  for (const [catKey, category] of Object.entries(CATEGORIES)) {
    if (category.products && category.products.some((p) => p.id.toLowerCase() === normalizedId)) {
      return catKey;
    }
  }

  const product = PRODUCTS[normalizedId];
  if (product && product.categoryName) {
    const catNameLower = product.categoryName.toLowerCase();
    for (const catKey of Object.keys(CATEGORIES)) {
      if (catNameLower.includes(catKey)) {
        return catKey;
      }
    }
  }

  return "bluwae";
}

/**
 * Generates the canonical URL for a product: /portfolio/[category]/[product]
 */
export function getProductUrl(productId: string, categoryId?: string): string {
  const category = categoryId || getProductCategory(productId);
  return `/portfolio/${category}/${productId}`;
}

/**
 * Generates the canonical URL for a category: /portfolio/[category]
 */
export function getCategoryUrl(categoryId: string): string {
  return `/portfolio/${categoryId}`;
}

export const PRODUCT_IMAGE_ALTS: Record<string, string> = {
  "aquasmith": "AQUASMITH atmospheric water generator",
  "aquarius-series": "AQUARIUS SERIES premium glass bottling plant",
  "primus": "PRIMUS fully automatic glass bottling plant",
  "quantm": "QUANTM compact glass bottling plant",
  "sp-lmeister": "SPÜLMEISTER bottle washing system",
  "spiulmeister": "SPÜLMEISTER bottle washing system",
  "s-wasser-mini": "SÜẞWASSER glass bottling system with dual-output dispensing",
  "aenon": "AENON water cooler with dispenser from TRUBLU",
  "alfa-ct": "ALFA CT water cooler with dispenser from TRUBLU",
  "alfa-100": "ALFA water cooler with dispenser from TRUBLU",
  "aquallence": "AQUALLENCE wall-mount hydration station from ZVR",
  "assistflow": "ASSISTFLOW drinking water station from BLUWAE",
  "aurela": "AURELLA premium water dispenser from TRUBLU",
  "enki": "ENKI drinking water station from BLUWAE",
  "enki-ct": "ENKI.CT countertop drinking water station from BLUWAE",
  "eno-ct": "ENKI.CT countertop drinking water station from BLUWAE",
  "epsilon": "EPSILON water cooler with dispenser from TRUBLU",
  "gsp": "GSP sensor-based water dispenser from BLUWAE",
  "hkn": "HKN commercial water faucet from WATERMATIC",
  "indus": "INDUS commercial drinking water faucet from WATERMATIC",
  "lagoon": "LAGOON water cooler with dispenser from TRUBLU",
  "led-uv-c": "LED UV-C water dispensing system with UV-C protection from WATERMATIC",
  "moses": "MOSES smart drinking water faucet from WATERMATIC",
  "nt01": "NT01 bottle filling station from ZVR",
  "piper": "PIPER smart drinking water faucet from WATERMATIC",
  "plusultra": "PLUS ULTRA drinking water fountain with bottle filler from ZVR",
  "pos": "POS drinking water station from BLUWAE",
  "reva": "REVA drinking water station from BLUWAE",
  "rom-grande": "ROM Grande drinking water station from BLUWAE",
  "rom-ct": "ROM.CT countertop hydration system from BLUWAE",
  "sigma": "SIGMA floor-standing water cooler and dispenser from TRUBLU",
  "touch": "TOUCH smart drinking water faucet from WATERMATIC",
  "var-series": "VAR drinking water station from BLUWAE",
  "var-ct": "VAR.CT countertop drinking water station from BLUWAE",
  "venus": "VENUS drinking water station from BLUWAE",
  "yami": "YAMI water cooler with dispenser from TRUBLU",
};

/**
 * Resolves alt text for a product image, preferring CMS-provided per-image alt text.
 */
export function getProductImageAlt(
  productId: string,
  fallbackName: string,
  imageAlts?: string[],
  imageIndex = 0
): string {
  const cmsAlt = imageAlts?.[imageIndex]?.trim();
  if (cmsAlt) return cmsAlt;
  const firstCmsAlt = imageAlts?.find((a) => a && a.trim())?.trim();
  if (firstCmsAlt) return firstCmsAlt;
  return PRODUCT_IMAGE_ALTS[productId.toLowerCase()] || fallbackName;
}

export const PRODUCT_CARD_DESCRIPTIONS: Record<string, string> = {
  "var-series": "High-capacity commercial drinking water station with 5-stage RO purification and touchless dispensing.",
  "var-ct": "Compact countertop drinking water station combining advanced RO purification with hygienic dispensing.",
  "enki": "Floor-standing hydration station engineered with multi-stage filtration and LED UV-C protection.",
  "enki-ct": "Countertop drinking water station delivering purified hot, cold, and ambient water for offices.",
  "pos": "Point-of-use commercial drinking water station designed for continuous institutional hydration.",
  "rom-grande": "High-output drinking water station built for large offices, campuses, and high-footfall venues.",
  "rom-ct": "Space-saving countertop hydration system with integrated RO purification and UV-C sterilization.",
  "reva": "Sleek stainless steel drinking water station with intelligent purification and zero-plastic water path.",
  "gsp": "Sensor-operated drinking water station engineered for touch-free hygiene in shared spaces.",
  "assistflow": "Accessible commercial drinking water station designed for effortless, inclusive workplace hydration.",
  "venus": "Intelligent drinking water station pairing multi-stage RO purification with sustainable performance.",
  "aenon": "Touchless high-capacity water cooler and dispenser with in-tank LED UV-C sterilization.",
  "alfa-100": "Stainless steel office water dispenser featuring rapid cooling and hygienic point-of-use dispensing.",
  "alfa-ct": "Compact countertop water dispenser delivering chilled, hot, and ambient water for workplaces.",
  "aurela": "IoT-enabled office water dispenser combining precision temperature control with touch-free hygiene.",
  "lagoon": "High-volume commercial water cooler and dispenser engineered for demanding workplace environments.",
  "yami": "Versatile plumbed-in water dispenser with enrichment options and multi-temperature delivery.",
  "epsilon": "Touchless RO-purified water dispenser built for modern offices and institutional lounges.",
  "sigma": "Floor-standing water cooler and dispenser with durable stainless steel construction.",
  "nt01": "Wall-mounted drinking water fountain and bottle filling station for schools, airports, and public spaces.",
  "aquallence": "Recessed wall-mount hydration station with filtered bottle filler and concealed chilling unit.",
  "plusultra": "Bi-level drinking water fountain and bottle filling station built for high-traffic public venues.",
  "piper": "Touchless stainless steel drinking water faucet with concealed under-counter purification.",
  "moses": "Smart sensor-operated drinking water tap engineered for hygienic workplace pantries.",
  "hkn": "Durable commercial drinking water tap with clean under-counter filtration integration.",
  "indus": "ADA-compliant smart drinking water faucet delivering chilled and ambient purified water.",
  "touch": "Hygienic electronic drinking water tap designed for offices, restaurants, and hospitality.",
  "led-uv-c": "Under-counter drinking water faucet system with point-of-use LED UV-C sterilization.",
  "aquarius-series": "Automated in-house glass bottling plant for hotels and luxury hospitality venues.",
  "primus": "Turnkey fully automatic glass bottle washing, filling, and capping plant for hospitality.",
  "quantm": "Compact modular glass bottling plant engineered for zero-plastic hotel and resort water service.",
  "sp-lmeister": "Dedicated stainless steel glass bottle washing system for turnkey hospitality bottling lines.",
  "s-wasser-mini": "Dual-output glass bottling and dispensing station for sustainable hospitality table water.",
  "aquasmith": "Atmospheric water generator producing mineral-balanced drinking water directly from air.",
};

/**
 * Returns a concise product-specific description for related-product cards.
 */
export function getProductShortDescription(product: ProductDetails): string {
  const custom = product.description?.trim() || product.heroSubtitle?.trim() || product.heroSubtext?.trim();
  if (custom && custom.length > 15) return custom;
  const mapped = PRODUCT_CARD_DESCRIPTIONS[product.id.toLowerCase()];
  if (mapped) return mapped;
  const featureDesc = product.featuresList?.[0]?.description?.trim();
  if (featureDesc) {
    return featureDesc.length > 130 ? `${featureDesc.slice(0, 127).trim()}...` : featureDesc;
  }
  return `${product.name} — ${product.categoryName || "Sustainable hydration system by WAE."}`;
}
