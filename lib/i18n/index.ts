import { en } from "./en";
import { es } from "./es";
import type { Copy } from "./types";
import type { Locale } from "../validation";

export const COPY: Record<Locale, Copy> = { en, es };
export const DEFAULT_LOCALE: Locale = "en";

export type { Copy };
