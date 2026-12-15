export const WHATSAPP_NUMBER = "50255116881";

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

/** Sends a GA4 / Google Ads event when a WhatsApp booking link is clicked. */
export function trackWhatsAppClick(location: string) {
  if (typeof window === "undefined") return;
  const w = window as GtagWindow;
  w.gtag?.("event", "whatsapp_click", { location });
}
