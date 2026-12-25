import { DOMParser, parseHTML } from "linkedom";

/** Заголовки и теги, без которых страницу нельзя отдавать в карту сайта. */
export function checkIndexablePage(html: string, url: string): string[] {
  const { document } = parseHTML(html);
  const errors: string[] = [];
  const title = document.querySelector("title")?.textContent?.trim() || "";
  if (!title) errors.push("нет title");
  if (/не найдена|404/i.test(title)) errors.push("title страницы 404");
  if (!document.querySelector('meta[name="description"]')?.getAttribute("content")?.trim()) errors.push("нет description");
  const robots = [...document.querySelectorAll('meta[name="robots"]')].map(node => node.getAttribute("content") || "").join(",");
  if (/noindex/i.test(robots)) errors.push("meta robots содержит noindex");
  const canonicals = [...document.querySelectorAll('link[rel="canonical"]')].map(node => node.getAttribute("href"));
  if (canonicals.length !== 1 || canonicals[0] !== url) errors.push(`canonical ${canonicals.join(", ") || "отсутствует"} вместо ${url}`);
  if (![...document.querySelectorAll("h1")].some(node => node.textContent?.trim())) errors.push("нет H1");
  if (document.querySelector("link[hreflang]")) errors.push("hreflang указывает на несуществующие языковые версии");
  return errors;
}

/** Служебные страницы и каталоги: в HTML не должно остаться данных для индексации. */
export function checkClosedPage(html: string): string[] {
  const { document } = parseHTML(html);
  const errors: string[] = [];
  const robots = document.querySelector('meta[name="robots"]')?.getAttribute("content") || "";
  if (!/noindex/i.test(robots)) errors.push("meta robots без noindex");
  if (document.querySelector('link[rel="canonical"]')) errors.push("у закрытой страницы есть canonical");
  if (document.querySelector('meta[property^="og:"],script[type="application/ld+json"],link[hreflang]')) errors.push("остались данные для поисковой выдачи");
  return errors;
}

export function sitemapUrls(xml: string): string[] {
  const document = new DOMParser().parseFromString(xml, "text/xml");
  if (document.documentElement?.localName !== "urlset") throw new Error("Ожидалась XML-карта сайта urlset");
  const urls = [...document.querySelectorAll("url > loc")].map(node => node.textContent.trim());
  if (urls.some(url => !/^https?:\/\//.test(url))) throw new Error("Карта содержит недопустимый URL");
  if (new Set(urls).size !== urls.length) throw new Error("Карта содержит повторяющиеся URL");
  return urls;
}
