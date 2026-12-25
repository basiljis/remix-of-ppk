/**
 * Внешняя проверка сайта после деплоя: npm run smoke:production [-- https://unvrsm.ru]
 * Проверяет каждую запись карты сайта и поведение служебных адресов.
 * Отчёт сохраняется в smoke-report.json; при любой ошибке код завершения 1.
 */
import { writeFileSync } from "node:fs";
import { checkClosedPage, checkIndexablePage, sitemapUrls } from "./site-checks";

const origin = (process.argv[2] || "https://unvrsm.ru").replace(/\/$/, "");
const failures: { url: string; errors: string[] }[] = [];
const get = (path: string) => fetch(origin + (path.startsWith("http") ? new URL(path).pathname + new URL(path).search : path), { redirect: "manual", headers: { "User-Agent": "unvrsm-smoke-test" } });
const report = (url: string, errors: string[]) => { if (errors.length) failures.push({ url, errors }); };

const sitemap = await get("/sitemap.xml");
const urls = sitemap.ok ? sitemapUrls(await sitemap.text()) : [];
if (!urls.length) report("/sitemap.xml", [`карта сайта недоступна или пуста (HTTP ${sitemap.status})`]);

for (const path of ["/specialists", "/organizations"]) if (!urls.some(url => new URL(url).pathname === path)) report(path, ["Каталог отсутствует в карте сайта"]);
const queue = [...urls];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let url = queue.shift(); url; url = queue.shift()) {
    try {
      const response = await get(url);
      const errors = response.status === 200 ? checkIndexablePage(await response.text(), url) : [`HTTP ${response.status}`];
      if (/noindex/i.test(response.headers.get("x-robots-tag") || "")) errors.push("X-Robots-Tag noindex");
      report(url, errors);
    } catch (error) { report(url, [String(error)]); }
  }
}));

for (const path of ["/home"]) {
  const response = await get(path);
  report(path, [301, 308].includes(response.status) && response.headers.get("location")?.replace(origin, "") === "/" ? [] : [`ожидался редирект на /, получен HTTP ${response.status}`]);
}
for (const path of ["/does-not-exist", "/en/", "/zh/about", "/s/does-not-exist", "/o/does-not-exist"]) {
  const response = await get(path);
  report(path, response.status === 404 ? [] : [`ожидался HTTP 404, получен ${response.status}`]);
}
for (const path of ["/app", "/auth", "/register"]) {
  const response = await get(path);
  const errors = response.status === 200 ? checkClosedPage(await response.text()) : [`HTTP ${response.status}`];
  if (!/noindex/i.test(response.headers.get("x-robots-tag") || "")) errors.push("нет X-Robots-Tag noindex");
  report(path, errors);
}

const result = { origin, checkedAt: new Date().toISOString(), sitemapUrls: urls.length, failures };
writeFileSync(process.env.SMOKE_REPORT || "smoke-report.json", JSON.stringify(result, null, 2));
if (failures.length) {
  for (const failure of failures) console.error(`✗ ${failure.url}: ${failure.errors.join("; ")}`);
  console.error(`Проверка не пройдена: ${failures.length} адресов с ошибками из ${urls.length} в карте сайта.`);
  process.exit(1);
}
console.log(`Проверка пройдена: ${urls.length} адресов карты сайта и служебные адреса отвечают как задумано.`);
