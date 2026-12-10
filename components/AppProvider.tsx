"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { es } from "@/lib/content/es";
import { en } from "@/lib/content/en";
import type { Copy } from "@/lib/content/types";
import { newRound, parseRound, ROUND_STORAGE_KEY, type Round } from "@/lib/round";

export type Locale = "es" | "en";
export const DEFAULT_LOCALE: Locale = "es";
const LOCALE_KEY = "gi-locale";
const COPY: Record<Locale, Copy> = { es, en };

type AppState = {
  locale: Locale;
  t: Copy;
  hydrated: boolean;
  toggleLocale: () => void;
  round: Round | null;
  updateRound: (fn: (r: Round) => Round) => void;
  startRound: () => Round;
};

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [round, setRound] = useState<Round | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Restore language (?lang= wins, then the saved choice) and the round in progress.
  useEffect(() => {
    let initial: Locale = DEFAULT_LOCALE;
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      const saved = localStorage.getItem(LOCALE_KEY);
      if (param === "es" || param === "en") initial = param;
      else if (saved === "es" || saved === "en") initial = saved;
      setRound(parseRound(localStorage.getItem(ROUND_STORAGE_KEY)));
    } catch {
      /* storage unavailable: defaults */
    }
    setLocale(initial);
    setHydrated(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = COPY[locale].meta.title;
    if (!hydrated) return;
    try {
      localStorage.setItem(LOCALE_KEY, locale);
    } catch {
      /* ignore */
    }
  }, [locale, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (round) localStorage.setItem(ROUND_STORAGE_KEY, JSON.stringify(round));
      else localStorage.removeItem(ROUND_STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, [round, hydrated]);

  const toggleLocale = useCallback(() => setLocale((l) => (l === "es" ? "en" : "es")), []);
  const updateRound = useCallback((fn: (r: Round) => Round) => setRound((r) => (r ? fn(r) : r)), []);
  const startRound = useCallback(() => {
    const r = newRound();
    setRound(r);
    return r;
  }, []);

  const value = useMemo<AppState>(
    () => ({ locale, t: COPY[locale], hydrated, toggleLocale, round, updateRound, startRound }),
    [locale, hydrated, toggleLocale, round, updateRound, startRound],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp outside AppProvider");
  return v;
}
