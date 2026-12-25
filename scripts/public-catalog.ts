/** Only the fields already shown by the public catalog UI; never use a service-role key. */
export interface PublicCatalogRecord {
  id: string;
  public_slug: string | null;
  [field: string]: unknown;
}
export interface PublicCatalogData {
  specialists: PublicCatalogRecord[];
  organizations: PublicCatalogRecord[];
}
export function catalogPaths(catalog: PublicCatalogData) {
  return [...catalog.specialists.filter(row => row.public_slug).map(row => `/s/${row.public_slug}`), ...catalog.organizations.filter(row => row.public_slug).map(row => `/o/${row.public_slug}`)];
}
