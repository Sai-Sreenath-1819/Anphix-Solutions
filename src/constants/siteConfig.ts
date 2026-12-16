const rawSite = String(import.meta.env.VITE_PUBLIC_SITE_URL || "https://www.anphix.com").trim();
function safeOrigin(value: string) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" ? parsed.origin : "https://www.anphix.com";
  } catch {
    return "https://www.anphix.com";
  }
}
export const siteOrigin = safeOrigin(rawSite);
export const policyApproved = import.meta.env.VITE_PUBLIC_POLICY_APPROVED === "true";
