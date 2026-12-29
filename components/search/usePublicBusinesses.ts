"use client";

import { useEffect, useState } from "react";
import type { Business } from "@/lib/data/businesses";

export function usePublicBusinesses(enabled: boolean) {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    fetch("/api/discovery", { signal: controller.signal, credentials: "omit", cache: "no-store" })
      .then(async response => {
        if (!response.ok) throw new Error(String(response.status));
        const rows: unknown = await response.json();
        if (!Array.isArray(rows)) throw new Error("invalid catalog");
        if (!controller.signal.aborted) setBusinesses(rows);
      })
      .catch(() => {
        if (!controller.signal.aborted) setBusinesses([]);
      });
    return () => controller.abort();
  }, [enabled]);
  return businesses;
}
