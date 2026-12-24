/**
 * Генерация public/sitemap.xml.
 * Статические маршруты + все опубликованные статьи и новости блога из Supabase.
 * Запускается автоматически перед `vite dev` (predev).
 * Production-карту создаёт scripts/prerender.ts после успешного рендера всех страниц.
 */
import { resolve } from "path";
import { loadEnv } from "vite";
import { legalSections, getLegalDocumentPath } from "../src/data/legalSections";
import { getBuildSupabaseUrl } from "./build-api";
import { fetchWithRetries, writeSitemapWhenAvailable } from "./sitemap-fetch";

const BASE_URL = "https://unvrsm.ru";

const SUPABASE_URL = getBuildSupabaseUrl();
const env = { ...loadEnv("development", process.cwd(), ""), ...process.env };
const SUPABASE_KEY = env.VITE_SUPABASE_PUBLISHABLE_KEY;

type Entry = {
  path: string;
  changefreq?: string;
  priority?: string;
  lastmod?: string;
};

const staticEntries: Entry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about", changefreq: "monthly", priority: "0.9" },
  { path: "/features", changefreq: "monthly", priority: "0.9" },
  { path: "/pricing", changefreq: "monthly", priority: "0.8" },
  { path: "/for-specialists", changefreq: "monthly", priority: "0.9" },
  { path: "/for-organizations", changefreq: "monthly", priority: "0.9" },
  { path: "/for-parents", changefreq: "monthly", priority: "0.9" },
  { path: "/parent-test", changefreq: "monthly", priority: "0.8" },
  { path: "/blog", changefreq: "daily", priority: "0.9" },
  { path: "/legal", changefreq: "weekly", priority: "0.8" },
  { path: "/guides/pmpk-preparation", changefreq: "monthly", priority: "0.9" },
  { path: "/guides/ppk-conclusion", changefreq: "monthly", priority: "0.9" },
  { path: "/guides/ppk-protocol", changefreq: "monthly", priority: "0.9" },
  { path: "/guides/workload-norms", changefreq: "monthly", priority: "0.9" },
  { path: "/guides/pmpk-characteristic", changefreq: "monthly", priority: "0.9" },
  { path: "/guides/parent-refusal", changefreq: "monthly", priority: "0.9" },
  { path: "/guides/iom", changefreq: "monthly", priority: "0.9" },
  { path: "/templates", changefreq: "monthly", priority: "0.9" },
  ...legalSections.flatMap(section => section.docs.map(doc => ({ path: getLegalDocumentPath(section.id, doc), changefreq: "monthly", priority: "0.6" }))),
];

async function fetchPosts(): Promise<Entry[] | null> {
  const url =
    `${SUPABASE_URL}/rest/v1/blog_posts` +
    `?select=slug,category,published_at,updated_at&published=eq.true&order=published_at.desc&limit=1000`;
    const data = await fetchWithRetries(url, { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` });
    if (data === null) return null;
    const rows = data as Array<{
      slug: string;
      category: string;
      published_at: string | null;
      updated_at: string | null;
    }>;
    const now = Date.now();
    return rows
      .filter((r) => r.slug && (!r.published_at || Date.parse(r.published_at) <= now))
      .map((r) => ({
        path: `/blog/${r.slug}`,
        changefreq: r.category === "news" ? "weekly" : "monthly",
        priority: r.category === "news" ? "0.7" : "0.8",
        lastmod: (r.updated_at || r.published_at || undefined)?.slice(0, 10),
      }));
}

function renderUrl(e: Entry) {
  // Языковых версий страниц пока нет, поэтому в карте только русские адреса без hreflang.
  const lines = ["  <url>", `    <loc>${BASE_URL}${e.path}</loc>`];
  if (e.lastmod) lines.push(`    <lastmod>${e.lastmod}</lastmod>`);
  if (e.changefreq) lines.push(`    <changefreq>${e.changefreq}</changefreq>`);
  if (e.priority) lines.push(`    <priority>${e.priority}</priority>`);
  lines.push("  </url>");
  return lines.join("\n");
}

const posts = SUPABASE_KEY ? await fetchPosts() : null;
const entries = [...staticEntries, ...(posts || [])];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map(renderUrl),
  "</urlset>",
].join("\n");

if (writeSitemapWhenAvailable(resolve("public/sitemap.xml"), xml + "\n", posts !== null)) {
  console.log(`sitemap.xml обновлён: ${entries.length} записей (статей блога: ${posts?.length || 0})`);
} else {
  console.warn("[sitemap] API недоступен после трёх попыток. Предыдущая карта сайта сохранена.");
}
