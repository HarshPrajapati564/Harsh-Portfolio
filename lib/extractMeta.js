function getMetaContent(html, key) {
  const patterns = [
    new RegExp(
      `<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']+)["']`,
      "i"
    ),
    new RegExp(
      `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${key}["']`,
      "i"
    ),
  ];

  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) return decodeHtmlEntities(match[1].trim());
  }
  return null;
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function getTitle(html) {
  const og = getMetaContent(html, "og:title");
  if (og) return og;
  const match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  return match?.[1] ? decodeHtmlEntities(match[1].trim()) : null;
}

function getDescription(html) {
  return (
    getMetaContent(html, "og:description") ||
    getMetaContent(html, "description") ||
    null
  );
}

function getKeywords(html) {
  const raw =
    getMetaContent(html, "keywords") ||
    getMetaContent(html, "og:keywords") ||
    "";
  const fromMeta = raw
    .split(/[,;|]/)
    .map((k) => k.trim())
    .filter(Boolean);

  const h1Matches = [...html.matchAll(/<h1[^>]*>([^<]+)<\/h1>/gi)]
    .map((m) => decodeHtmlEntities(m[1].replace(/<[^>]+>/g, "").trim()))
    .filter(Boolean);

  const combined = [...new Set([...fromMeta, ...h1Matches.slice(0, 2)])];
  return combined.slice(0, 8);
}

function resolveImageUrl(imageUrl, baseUrl) {
  if (!imageUrl) return null;
  try {
    if (imageUrl.startsWith("//")) return `https:${imageUrl}`;
    if (imageUrl.startsWith("http")) return imageUrl;
    return new URL(imageUrl, baseUrl).href;
  } catch {
    return null;
  }
}

function getImage(html, baseUrl) {
  const candidates = [
    getMetaContent(html, "og:image"),
    getMetaContent(html, "twitter:image"),
    getMetaContent(html, "twitter:image:src"),
  ];

  for (const img of candidates) {
    const resolved = resolveImageUrl(img, baseUrl);
    if (resolved) return resolved;
  }
  return null;
}

export function getScreenshotUrl(url) {
  const encoded = encodeURIComponent(url);
  return `https://api.microlink.io?url=${encoded}&screenshot=true&meta=false&embed=screenshot.url`;
}

function normalizeHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/** Hosts where Microlink screenshots are unreliable — use site assets instead */
const DEFAULT_IMAGE_OVERRIDES = {
  "edutorapp.com": "https://edutorapp.com/images/edutor.png",
};

export function getImageOverride(url, explicitOverride) {
  if (explicitOverride) return explicitOverride;
  const host = normalizeHost(url);
  return DEFAULT_IMAGE_OVERRIDES[host] || null;
}

export async function fetchProjectMeta(url, options = {}) {
  const { imageOverride = null } = options;
  const normalizedUrl = url.startsWith("http") ? url : `https://${url}`;
  const forcedImage = getImageOverride(normalizedUrl, imageOverride);

  let title = null;
  let description = null;
  let keywords = [];
  let image = forcedImage || null;

  try {
    const res = await fetch(normalizedUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; PortfolioBot/1.0; +https://github.com/HarshPrajapati564)",
        Accept: "text/html",
      },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(12000),
    });

    if (res.ok) {
      const html = await res.text();
      title = getTitle(html);
      description = getDescription(html);
      keywords = getKeywords(html);
      if (!image) {
        image = getImage(html, normalizedUrl);
      }
    }
  } catch {
    /* fall through to defaults */
  }

  if (!image) {
    image = getScreenshotUrl(normalizedUrl);
  }

  const hostname = new URL(normalizedUrl).hostname.replace("www.", "");

  return {
    url: normalizedUrl,
    title: title || hostname,
    description:
      description ||
      `Live production website — ${hostname}`,
    keywords: keywords.length
      ? keywords
      : ["Web App", "Next.js", "Responsive", "Production"],
    image,
    imageFit: options.imageFit || (forcedImage ? "contain" : "cover"),
  };
}
