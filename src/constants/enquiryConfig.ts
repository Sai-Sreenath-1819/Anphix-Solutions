// Public configuration only. Never add any private credentials here.
const whatsapp = String(import.meta.env.VITE_PUBLIC_WHATSAPP_NUMBER || "").replace(/[+\s()-]/g, "");
export const whatsappNumber = /^\d{8,15}$/.test(whatsapp) ? whatsapp : "";

const formHost = String(import.meta.env.VITE_CONTACT_FORM_HOST || "").toLowerCase().trim();
export const canSubmitEnquiries = import.meta.env.PROD &&
  import.meta.env.VITE_CONTACT_FORM_ENABLED === "true" &&
  formHost.length > 0 &&
  window.location.hostname.toLowerCase() === formHost &&
  window.location.protocol === "https:";
