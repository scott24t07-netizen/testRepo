type EventName = "viewed" | "clicked_love_yes" | "clicked_marry_yes" | "shared";

const ANALYTICS_ENABLED = typeof window !== "undefined" && process.env.NODE_ENV === "production";

export function track(event: EventName) {
  if (!ANALYTICS_ENABLED) return;
  try {
    if (typeof window !== "undefined" && (window as unknown as { gtag?: (a: string, b: string, c: object) => void }).gtag) {
      (window as unknown as { gtag: (a: string, b: string, c: object) => void }).gtag("event", event, { send_to: "default" });
    }
    if (process.env.NODE_ENV === "development") {
      console.debug("[analytics]", event);
    }
  } catch {
    // ignore
  }
}
