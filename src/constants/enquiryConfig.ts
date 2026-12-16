// Public configuration only. Never add any private credentials here.

const formHost = String(import.meta.env.VITE_CONTACT_FORM_HOST || "").toLowerCase().trim();
export const canSubmitEnquiries = import.meta.env.PROD &&
  import.meta.env.VITE_CONTACT_FORM_ENABLED === "true" &&
  formHost.length > 0 &&
  window.location.hostname.toLowerCase() === formHost &&
  window.location.protocol === "https:";
