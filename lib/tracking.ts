/**
 * Utility for tracking lead conversions across OpenAI Measurement Pixel,
 * Google Tag Manager (dataLayer), and Meta (Facebook) Pixel.
 * Should only be called after server confirmation of form submission.
 * GA4 `generate_lead` is triggered inside GTM from `wae_form_submit_success`
 * to prevent duplicate lead events.
 */
export interface LeadTrackingContext {
  form_type?: string;
  product_name?: string;
  product_category?: string;
}

export function trackLeadCreated(context: LeadTrackingContext = {}) {
  if (typeof window === "undefined") return;

  const formType = context.form_type || "general_enquiry";
  const productName = context.product_name || "";
  const productCategory = context.product_category || "";

  // 1. OpenAI Measurement Pixel
  try {
    if (typeof (window as any).oaiq === "function") {
      (window as any).oaiq("measure", "lead_created", { type: "customer_action" });
    } else if (typeof oaiq === "function") {
      oaiq("measure", "lead_created", { type: "customer_action" });
    }
  } catch (e) {
    console.warn("OpenAI measurement pixel error:", e);
  }

  // 2. Google Tag Manager / dataLayer (SEO team triggers GA4 `generate_lead` in GTM)
  try {
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({
      event: "wae_form_submit_success",
      form_type: formType,
      product_name: productName,
      product_category: productCategory,
    });
  } catch (e) {
    console.warn("dataLayer push error:", e);
  }

  // 3. Meta (Facebook) Pixel (if present)
  try {
    if (typeof (window as any).fbq === "function") {
      (window as any).fbq("track", "Lead", {
        content_name: productName || undefined,
        content_category: productCategory || undefined,
      });
    }
  } catch (e) {
    console.warn("Meta pixel error:", e);
  }
}
