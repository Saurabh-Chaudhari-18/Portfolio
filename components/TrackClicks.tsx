"use client";

import { useEffect } from "react";

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

// Sends a GA4 event for any click on an element (or its parent) carrying
// data-track="name" or data-track="name:detail", e.g. "cv", "email",
// "github", "demo:01". One delegated listener, so new links only need the
// attribute. Does nothing if GA hasn't loaded (blocked, offline, dev).
export default function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      const [name, detail = ""] = (el.dataset.track ?? "").split(":");
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (!name || typeof gtag !== "function") return;
      gtag("event", `click_${name}`, {
        detail,
        link_url: el.getAttribute("href") ?? "",
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
