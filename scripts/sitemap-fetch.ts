import { writeFileSync } from "node:fs";

export async function fetchWithRetries(url: string, headers: Record<string, string>, fetcher: typeof fetch = fetch, pause: (ms: number) => Promise<void> = ms => new Promise(resolve => setTimeout(resolve, ms))) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetcher(url, { headers, signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data: unknown = await response.json();
      if (!Array.isArray(data)) throw new Error("Некорректный ответ API");
      return data;
    } catch (error) {
      console.warn(`[sitemap] Попытка ${attempt}/3: ${(error as Error).message}`);
      if (attempt < 3) await pause(5000);
    }
  }
  return null;
}

export function writeSitemapWhenAvailable(destination: string, xml: string, available: boolean) {
  if (!available) return false;
  writeFileSync(destination, xml, "utf8");
  return true;
}