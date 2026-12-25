import { createServer, loadEnv } from "vite";
import { parseHTML } from "linkedom";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { getBuildSupabaseUrl } from "./build-api";
import { fetchWithRetries } from "./sitemap-fetch";
import { publicPaths } from "./public-pages";
import { checkClosedPage, checkIndexablePage } from "./site-checks";
import { catalogPaths, type PublicCatalogData, type PublicCatalogRecord } from "./public-catalog";
import type { BlogPost } from "../src/types/blog";
import type { SeoMeta } from "../src/hooks/useSeoMeta";

const root = process.cwd();
const env = { ...loadEnv("production", root, ""), ...Object.fromEntries(Object.entries(process.env).filter(([, value]) => Boolean(value))) };
const output = resolve(process.env.PRERENDER_OUT_DIR || "dist");
const origin = "https://unvrsm.ru";
const templatePath = resolve(output, "index.html");
if (!existsSync(templatePath)) throw new Error("Сначала выполните vite build");
const template = readFileSync(templatePath, "utf8");
const url = getBuildSupabaseUrl(env);
const key = env.VITE_SUPABASE_PUBLISHABLE_KEY;
if (!url || !key) throw new Error("Нет настроек публичного API для генерации страниц");
const posts: BlogPost[] = [];
for (let offset = 0; ; offset += 1000) {
  const data = await fetchWithRetries(`${url}/rest/v1/blog_posts?select=*&published=eq.true&published_at=lte.${encodeURIComponent(new Date().toISOString())}&order=published_at.desc,slug.asc&limit=1000&offset=${offset}`, { apikey: key, Authorization: `Bearer ${key}` });
  if (data === null) throw new Error("Блог недоступен: выпуск неполной версии остановлен, повторите сборку позже.");
  posts.push(...data as BlogPost[]);
  publicPaths(posts.map(post => post.slug));
  if (data.length < 1000) break;
}
// Anonymous requests use the same publication filters and field allowlist as the public UI.
async function fetchCatalog(table: string, select: string, filters: string): Promise<PublicCatalogRecord[]> {
  const rows: PublicCatalogRecord[] = [];
  for (let offset = 0; ; offset += 1000) {
    const data = await fetchWithRetries(`${url}/rest/v1/${table}?select=${encodeURIComponent(select)}&${filters}&order=id.asc&limit=1000&offset=${offset}`, { apikey: key, Authorization: `Bearer ${key}` });
    if (data === null) throw new Error(`Каталог ${table} недоступен: неполный выпуск остановлен.`);
    rows.push(...data as PublicCatalogRecord[]);
    publicPaths(posts.map(post => post.slug), 2000, rows.filter(row => row.public_slug).map(row => `/${table === "profiles" ? "s" : "o"}/${row.public_slug}`));
    if (data.length < 1000) return rows;
  }
}
const catalog: PublicCatalogData = {
  specialists: await fetchCatalog("profiles", "id,full_name,public_bio,public_photo_url,public_slug,work_experience,education,education_entries,achievements,certificate_images,specializations,work_directions,is_private_practice,show_pricing,consultation_price,consultation_duration,session_packages,work_format,work_district,position_id,organization_id,position:positions(id,name),organization:organizations(id,name,district,public_slug)", "is_published=eq.true&is_blocked=eq.false"),
  organizations: await fetchCatalog("organizations", "id,name,full_name,public_description,public_slug,logo_url,district,address,phone,email,website,type,metro_station,region_id", "is_published=eq.true&is_archived=eq.false"),
};
const paths = publicPaths(posts.map(post => post.slug), 2000, catalogPaths(catalog));
const server = await createServer({ configFile: resolve("vite.config.ts"), mode: "production", server: { middlewareMode: true }, appType: "custom" });
try {
  const { renderPublicPage } = await server.ssrLoadModule("/src/prerender.tsx") as { renderPublicPage: (path: string, posts: BlogPost[], catalog: PublicCatalogData) => Promise<{ html: string; meta: SeoMeta }> };
  const rendered: { path: string; html: string; modified?: string }[] = [];
  for (const path of paths) {
    const page = await renderPublicPage(path, posts, catalog);
    const { document } = parseHTML(template);
    document.documentElement.setAttribute("lang", "ru");
    document.querySelectorAll('title,meta[name="description"],meta[name="robots"],meta[name="keywords"],meta[property^="og:"],meta[property^="article:"],meta[name^="twitter:"],link[rel="canonical"],link[hreflang],script[type="application/ld+json"]').forEach(node => node.remove());
    const title = document.createElement("title"); title.textContent = page.meta.title; document.head.appendChild(title);
    const tag = (attr: "name" | "property", name: string, content: string) => { const node = document.createElement("meta"); node.setAttribute(attr, name); node.setAttribute("content", content); document.head.appendChild(node); };
    const canonical = `${origin}${path}`;
    if (page.meta.noIndex) throw new Error(`Неиндексируемая страница в карте: ${path}`);
    tag("name", "description", page.meta.description); tag("name", "robots", "index, follow");
    for (const [name, content] of Object.entries({ "og:title": page.meta.ogTitle || page.meta.title, "og:description": page.meta.ogDescription || page.meta.description, "og:url": canonical, "og:type": page.meta.ogType || "website", "og:site_name": "universum.", "og:locale": "ru_RU", "og:image": page.meta.ogImage || `${origin}/og-image.png` })) tag("property", name, content);
    tag("name", "twitter:card", "summary_large_image"); tag("name", "twitter:title", page.meta.ogTitle || page.meta.title); tag("name", "twitter:description", page.meta.ogDescription || page.meta.description); tag("name", "twitter:image", page.meta.ogImage || `${origin}/og-image.png`);
    const link = document.createElement("link"); link.setAttribute("rel", "canonical"); link.setAttribute("href", canonical); document.head.appendChild(link);
    const schemas = page.meta.jsonLd ? (Array.isArray(page.meta.jsonLd) ? page.meta.jsonLd : [page.meta.jsonLd]) : [];
    schemas.forEach(schema => { const node = document.createElement("script"); node.setAttribute("type", "application/ld+json"); node.textContent = JSON.stringify(schema).replace(/</g, "\\u003c"); document.head.appendChild(node); });
    const rootNode = document.getElementById("root"); if (!rootNode) throw new Error("В шаблоне отсутствует root"); rootNode.innerHTML = page.html;
    document.getElementById("preloader")?.remove();
    rendered.push({ path, html: document.toString(), modified: posts.find(post => `/blog/${post.slug}` === path)?.updated_at });
  }
  // Каждая запись карты сайта обязана быть индексируемой страницей с собственным canonical.
  const invalid = rendered.flatMap(page => checkIndexablePage(page.html, `${origin}${page.path}`).map(error => `${page.path}: ${error}`));
  if (invalid.length) throw new Error(`Карта сайта не прошла проверку, выпуск остановлен:\n${invalid.join("\n")}`);
  // Кабинеты получают шаблон без данных для поисковой выдачи.
  const closedShell = (title: string, description: string, robots: string) => {
    const { document } = parseHTML(template);
    document.querySelectorAll('title,meta[name="description"],meta[name="robots"],meta[name="keywords"],meta[property^="og:"],meta[property^="article:"],meta[name^="twitter:"],link[rel="canonical"],link[hreflang],script[type="application/ld+json"]').forEach(node => node.remove());
    const titleNode = document.createElement("title"); titleNode.textContent = title; document.head.appendChild(titleNode);
    for (const [name, content] of [["description", description], ["robots", robots]]) { const node = document.createElement("meta"); node.setAttribute("name", name); node.setAttribute("content", content); document.head.appendChild(node); }
    const html = document.toString();
    const errors = checkClosedPage(html);
    if (errors.length) throw new Error(`Служебный шаблон «${title}»: ${errors.join("; ")}`);
    return html;
  };
  const appShell = closedShell("Личный кабинет — universum.", "Вход и личный кабинет платформы universum.", "noindex, nofollow");
  // Write only after every public route has rendered successfully.
  writeFileSync(resolve(output, "app-shell.html"), appShell);
  for (const page of rendered) { const destination = resolve(output, `.${page.path === "/" ? "" : page.path}/index.html`); mkdirSync(dirname(destination), { recursive: true }); writeFileSync(destination, page.html); }
  const xmlEscape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + rendered.map(page => `  <url><loc>${xmlEscape(origin + page.path)}</loc>${page.modified ? `<lastmod>${xmlEscape(page.modified)}</lastmod>` : ""}</url>`).join("\n") + "\n</urlset>\n";
  writeFileSync(resolve(output, "sitemap.xml"), sitemap);
  writeFileSync(resolve(output, "404.html"), '<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Страница не найдена — universum.</title></head><body><main><h1>Страница не найдена</h1><p>Проверьте адрес или вернитесь на сайт.</p><a href="/">На главную</a></main></body></html>');
  console.log(`Готовый HTML: ${rendered.length} публичных страниц; ${posts.length} статей. Карта сайта соответствует файлам.`);
} finally { await server.close(); }