"use client";

import { scan } from "react-scan";

// Dev-only render tracker. Per react-scan docs: module-level call so scans
// begin before the first React render. Gated on NODE_ENV — never in production.
if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  scan({ enabled: true, showToolbar: true, trackUnnecessaryRenders: false });
}

export function ReactScan() {
  return null;
}
