import { createContext } from "react";
import type { SeoMeta } from "@/hooks/useSeoMeta";

/** Build-only sink; normal browser rendering never supplies this context. */
export const PrerenderContext = createContext<{ meta?: SeoMeta } | null>(null);