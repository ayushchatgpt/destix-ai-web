"use client";

import { useEffect } from "react";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

const STORAGE_KEY = "destix_ignore_analytics";

function isBotOrInternalBrowser(): boolean {
  if (typeof window === "undefined") return false;

  try {
    if (window.localStorage.getItem(STORAGE_KEY) === "1") {
      return true;
    }
  } catch {
    // Ignore storage access errors in private contexts
  }

  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1") {
    return true;
  }

  if (typeof navigator !== "undefined") {
    if (navigator.webdriver) return true;
    const ua = navigator.userAgent || "";
    if (
      /HeadlessChrome|PhantomJS|Lighthouse|PageSpeed|Bytespider|Baiduspider|YandexBot|Sogou|PetalBot|SemrushBot|AhrefsBot/i.test(
        ua
      )
    ) {
      return true;
    }
  }

  return false;
}

export function FilteredAnalytics() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const ownerParam = params.get("owner") ?? params.get("ignore_analytics");
      if (ownerParam === "1" || ownerParam === "true") {
        window.localStorage.setItem(STORAGE_KEY, "1");
      } else if (ownerParam === "0" || ownerParam === "false") {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage/URL errors
    }
  }, []);

  return (
    <Analytics
      beforeSend={(event: BeforeSendEvent) => {
        if (isBotOrInternalBrowser()) {
          return null;
        }
        return event;
      }}
    />
  );
}

export default FilteredAnalytics;
