import { CATEGORIES, PRODUCTS } from "@/data/products";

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

  // Fallback: check if product exists in PRODUCTS with matching categoryName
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
  "aquarius-series": "AQUARIUS SERIES premium water bottling plant",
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
  "touch": "TOUCH smart drinking water faucet from WATERMATIC",
  "var-series": "VAR drinking water station from BLUWAE",
  "var-ct": "VAR.CT countertop drinking water station from BLUWAE",
  "venus": "VENUS drinking water station from BLUWAE",
  "yami": "YAMI water cooler with dispenser from TRUBLU",
};

/**
 * Resolves standardized alt text for a product image.
 */
export function getProductImageAlt(productId: string, fallbackName: string): string {
  return PRODUCT_IMAGE_ALTS[productId.toLowerCase()] || fallbackName;
}
