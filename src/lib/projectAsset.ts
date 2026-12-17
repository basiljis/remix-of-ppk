/** Resolve project CDN pointers on Lovable and on the self-hosted site. */
export function projectAsset(asset: { url: string }) {
  return asset.url.startsWith("/") ? `https://psych-con-buddy.lovable.app${asset.url}` : asset.url;
}