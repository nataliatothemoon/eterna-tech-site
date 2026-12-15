/**
 * Origins for basePath-mounted builds (see rewrites in next.config.ts).
 * Env vars override the defaults. Set DALA_DARI_ORIGIN=off to disable
 * the Dala Dari rewrite and homepage card.
 */

export const DEFAULT_LINGUA_MAP_ORIGIN = "https://lingua-map-v3.vercel.app";
export const DEFAULT_DALA_DARI_ORIGIN = "https://kazakhtradmed-v2.vercel.app";

export function cleanOrigin(value: string | undefined): string | undefined {
  return value?.trim().replace(/\/+$/, "") || undefined;
}

/** Lingua Map origin used by rewrites. */
export function resolveLinguaMapOrigin(): string {
  return cleanOrigin(process.env.LINGUA_MAP_ORIGIN) ?? DEFAULT_LINGUA_MAP_ORIGIN;
}

/**
 * Dala Dari origin used by rewrites and homepage links.
 * Defaults to the live kazakhtradmed-v2 deployment. Override with
 * DALA_DARI_ORIGIN, or set it to `off` / `none` to hide the tool.
 */
export function resolveDalaDariOrigin(): string | undefined {
  const raw = process.env.DALA_DARI_ORIGIN;
  if (raw !== undefined) {
    const cleaned = cleanOrigin(raw);
    if (!cleaned || cleaned.toLowerCase() === "off" || cleaned.toLowerCase() === "none") {
      return undefined;
    }
    return cleaned;
  }
  return DEFAULT_DALA_DARI_ORIGIN;
}
