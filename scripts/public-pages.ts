import { EXTRA_GUIDES } from "../src/data/extraGuides";
import { legalSections, getLegalDocumentPath } from "../src/data/legalSections";

export const PUBLIC_STATIC_PATHS = ["/", "/about", "/features", "/pricing", "/for-specialists", "/for-organizations", "/for-parents", "/blog", "/specialists", "/organizations", "/legal", "/templates", "/parent-test", "/privacy-policy", "/installation", "/registry", "/guides/pmpk-preparation", "/guides/ppk-conclusion", "/guides/ppk-protocol", "/guides/workload-norms", ...EXTRA_GUIDES.map(guide => `/guides/${guide.slug}`), ...legalSections.flatMap(section => [`/legal/${section.id}`, ...section.docs.map(doc => getLegalDocumentPath(section.id, doc))])];
export const MAX_PRERENDER_PAGES = 2000;
export function publicPaths(slugs: string[], limit = MAX_PRERENDER_PAGES, profiles: string[] = []) {
  const paths = [...new Set([...PUBLIC_STATIC_PATHS, ...slugs.map(slug => `/blog/${slug}`), ...profiles])];
  if (paths.length > limit) throw new Error(`Публичных страниц ${paths.length}, допустимо ${limit}. Сборка остановлена, существующая версия не заменена.`);
  if (paths.some(path => path.includes("..") || !/^\/[\p{L}\p{N}/_-]*$/u.test(path))) throw new Error("Недопустимый адрес публичной страницы");
  return paths;
}