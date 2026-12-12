/** Resolve a public/ file against Vite's base URL (root locally, repository subfolder on GitHub Pages). */
export function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, "")}`;
}
