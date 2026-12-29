"use client";

import { useState, useSyncExternalStore } from "react";
import { AREA_COOKIE, DEFAULT_AREA, businessInArea, resolveArea, type SearchArea } from "@/lib/local-area";
import { parseSearchParams, searchCategories } from "@/lib/search";
import { HeroSearch } from "@/components/sections/HeroSearch";
import { LocalDiscovery } from "./LocalDiscovery";
import { usePublicBusinesses } from "./usePublicBusinesses";

function subscribe(refresh: () => void) {
  window.addEventListener("pageshow", refresh);
  return () => window.removeEventListener("pageshow", refresh);
}

function preferredArea() {
  try {
    const prefix = AREA_COOKIE + "=";
    const value = document.cookie.split(";").map(s => s.trim()).find(s => s.startsWith(prefix));
    return resolveArea(undefined, value?.slice(prefix.length));
  } catch { return DEFAULT_AREA; }
}

export function HomeDiscovery() {
  const initial = useSyncExternalStore(subscribe, preferredArea, () => DEFAULT_AREA);
  const [selection, selectArea] = useState<SearchArea>();
  const area = selection ?? initial;
  const businesses = usePublicBusinesses(true);
  const local = businesses.filter(b => businessInArea(b, area));
  return (
    <section className="mx-auto mt-10 grid max-w-2xl gap-5 px-5">
      <HeroSearch businesses={local} />
      <LocalDiscovery key={area} query={parseSearchParams({ area }, businesses)}
        categories={searchCategories(local)} home onAreaChange={selectArea} />
    </section>
  );
}
