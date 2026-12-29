/**
 * Word-boundary SEO metadata clampers so programmatic titles and meta
 * descriptions stay within Google SERP display limits (<=60 / <=155 chars).
 */

export function clampTitle(raw: string, maxLen = 60): string {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;

  const brandSuffix = " | DestiX AI";
  const withoutBrand = clean
    .replace(/\s*\|\s*DestiX AI$/i, "")
    .replace(/\s*—\s*DestiX AI$/i, "")
    .trim();

  if (withoutBrand.length + brandSuffix.length <= maxLen) {
    return `${withoutBrand}${brandSuffix}`;
  }

  const budgetWithBrand = maxLen - brandSuffix.length;
  if (budgetWithBrand >= 28) {
    const sliced = withoutBrand.slice(0, budgetWithBrand + 1);
    const lastSpace = sliced.lastIndexOf(" ");
    const core = (lastSpace > 18 ? sliced.slice(0, lastSpace) : withoutBrand.slice(0, budgetWithBrand))
      .replace(/[\s&\-–—:,|(\[]+$/, "");
    if (core.length + brandSuffix.length <= maxLen) {
      return `${core}${brandSuffix}`;
    }
  }

  const sliced = clean.slice(0, maxLen + 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 24 ? sliced.slice(0, lastSpace) : clean.slice(0, maxLen)).replace(
    /[\s&\-–—:,|]+$/,
    ""
  );
}

export function clampDescription(raw: string, maxLen = 155): string {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;

  const sliced = clean.slice(0, maxLen);
  const lastPeriod = sliced.lastIndexOf(". ");
  if (lastPeriod >= 95) {
    return sliced.slice(0, lastPeriod + 1).trim();
  }
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > 80 ? sliced.slice(0, lastSpace) : clean.slice(0, maxLen - 1);
  const trimmed = cut.replace(/[\s,.;:\-–—]+$/, "");
  return `${trimmed}.`;
}
