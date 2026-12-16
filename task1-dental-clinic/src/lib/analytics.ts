type GtagParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (command: "event", eventName: string, params?: GtagParams) => void;
  }
}

/**
 * Sends a GA4 event. Safe to call when GA isn't configured or hasn't loaded
 * yet (e.g. blocked by an ad blocker): it simply does nothing.
 */
export function trackEvent(eventName: string, params: GtagParams = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
