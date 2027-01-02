const redirects = {
  "/home": "/",
  "/home/equipment": "/equipment",
  "/home/team": "/about",
  "/team": "/about",
  "/sign-details/business-services/outdoor-signage": "/business",
  "/land-use": "/Sign-Details/Land-Use-Signs",
  "/land-use.html": "/Sign-Details/Land-Use-Signs",
  "/directional": "/Construction-Stages/directional-signage",
  "/service-area/mill-creek": "/service-area/Mill-Creek",
  "/vehicles-stickers/domed-boat-letters": "/boat-letters",

  // Dead Ads / Google Sites slugs → matching product page (never homepage)
  "/construction-stages/public-notice-signs-land-use": "/Sign-Details/Land-Use-Signs",
  "/construction-stages/construction-site-safety-signs": "/Sign-Details/Construction-Safety-Signs",
  "/schedule-consultation": "/contact",
  "/contact-us": "/contact",
  "/quote": "/contact",
  "/big-bass-signs-full-quote": "/contact",
  "/specials": "/specials/truck-logo-packages",
  "/truck-logo-packages": "/specials/truck-logo-packages",
  "/truck-logos": "/specials/truck-logo-packages",
  "/business-services": "/business",
  "/business-services/outdoor-signage": "/business/banners",
  "/business-services/vehicle-graphics": "/vehicles",
  "/business-services/interior-signage": "/business/storefront",
  "/business-services/moveable-signage-street-level-signs": "/business/banners",
  "/vehicle-graphics": "/vehicles",
  "/boat-lettering": "/boat-letters",
  "/banners": "/business/banners",
  "/storefront": "/business/storefront",
  "/construction-signs": "/Sign-Details/Construction-Signs",
  "/safety-signs": "/Sign-Details/Construction-Safety-Signs",
  "/swppp": "/Construction-Stages/environmental-swppp-tree-protection",
  "/land-use-signs": "/Sign-Details/Land-Use-Signs",
  "/service-area/seattle-sdci-signs": "/Sign-Details/Land-Use-Signs",
  "/service-area/sammamish-land-use-signs": "/service-area/Sammamish",

  // Removed city pages → /service-area/Snohomish-County
  "/service-area/arlington": "/service-area/Snohomish-County",
  "/service-area/gold-bar": "/service-area/Snohomish-County",
  "/service-area/stanwood": "/service-area/Snohomish-County",

  // Removed city pages → /service-area/King-County
  "/service-area/des-moines": "/service-area/King-County",
  "/service-area/kent": "/service-area/King-County",
  "/service-area/normandy-park": "/service-area/King-County",
  "/service-area/seatac": "/service-area/King-County",
  "/service-area/snoqualmie": "/service-area/King-County",

  // Removed city pages → /service-area
  "/service-area/island-county": "/service-area",
  "/contact-us/schedule-consultation": "/contact",
  "/stickers": "/vehicles",
  "/stickers/carpet-stickers": "/carpet-decals",
  "/stickers/equipment": "/equipment",
  "/stickers/marketing": "/vehicles",
  "/stickers/hard-hat": "/vehicles",
  "/stickers/custom": "/vehicles",
  "/stickers/boats": "/boat-letters",
  "/signs/yard": "/business/banners",
  "/outdoor_signs": "/construction",
  "/sign-details/business-services": "/business",
  "/who-you-are": "/about",
  "/big-bass-signs/team": "/about",
  "/construction-stages/who-you-are": "/about",
};

const canonicalPaths = [
  "/",
  "/about",
  "/boat-letters",
  "/business",
  "/business/banners",
  "/business/yard-signs",
  "/business/floor-and-wall",
  "/business/storefront",
  "/business/a-frame-signs",
  "/carpet-decals",
  "/construction",
  "/contact",
  "/faq",
  "/directional",
  "/equipment",
  "/home/sponsorships",
  "/privacy-policy",
  "/vehicles",
  "/specials/truck-logo-packages",
  "/Sign-Details",
  "/Sign-Details/Land-Use-Signs",
  "/Sign-Details/Construction-Signs",
  "/Sign-Details/Construction-Safety-Signs",
  "/Sign-Details/Grant-Agency-Funded",
  "/Sign-Details/king-county-notice-board",
  "/Sign-Details/snohomish-public-notice",
  "/Construction-Stages",
  "/Construction-Stages/environmental-swppp-tree-protection",
  "/Construction-Stages/directional-signage",
  "/Construction-Stages/construction-site-safety-signs",
  "/Construction-Stages/who-you-are/Developer-land-use-planner",
  "/service-area",
  "/service-area/Lynnwood",
  "/service-area/Everett",
  "/service-area/Kirkland",
  "/service-area/Mill-Creek",
  "/service-area/Sammamish",
  "/service-area/Woodinville",
  "/service-area/Bothell-Construction-Signage",
  "/service-area/monroe-site-development",
  "/service-area/redmond-signage-services",
  "/service-area/Snohomish-County",
  "/service-area/King-County",
  "/service-area/Mountlake-Terrace",
  "/service-area/Edmonds",
  "/service-area/Brier",
  "/service-area/Lake-Forest-Park",
  "/service-area/Woodway",
  "/service-area/Shoreline",
  "/service-area/Mukilteo",
  "/service-area/Kenmore",
  "/service-area/Snohomish",
  "/service-area/Yarrow-Point",
  "/service-area/Hunts-Point",
  "/service-area/Seattle",
  "/service-area/Medina",
  "/service-area/Clyde-Hill",
  "/service-area/Langley",
  "/service-area/Lake-Stevens",
  "/service-area/Bainbridge-Island",
  "/service-area/Duvall",
  "/service-area/Poulsbo",
  "/service-area/Bellevue",
  "/service-area/Beaux-Arts-Village",
  "/service-area/Marysville",
  "/service-area/Mercer-Island",
  "/service-area/Newcastle",
  "/service-area/Carnation",
  "/service-area/Issaquah",
  "/service-area/Sultan",
  "/service-area/Granite-Falls",
  "/service-area/Tukwila",
  "/service-area/Burien",
  "/service-area/Renton",
  "/service-area/Port-Orchard",
  "/service-area/Coupeville",
  "/service-area/Oak-Harbor",
  "/service-area/Anacortes",
  "/service-area/Sedro-Woolley",
  "/service-area/Lyman",
  "/service-area/Hamilton",
  "/service-area/Concrete",
];

const canonicalByLower = Object.fromEntries(
  canonicalPaths.map((p) => [p.toLowerCase(), p])
);

const CANONICAL_HOST = "www.bigbasssigns.com";
const CANONICAL_ORIGIN = "https://www.bigbasssigns.com";
const APEX_HOST = "bigbasssigns.com";

function requestHost(request, url) {
  return (request.headers.get("host") || url.hostname).split(":")[0].toLowerCase();
}

function requestIsHttp(request, url) {
  if (url.protocol === "http:") return true;
  const visitor = request.headers.get("cf-visitor") || "";
  if (/"scheme"\s*:\s*"http"/i.test(visitor)) return true;
  const forwarded = (request.headers.get("x-forwarded-proto") || "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  return forwarded === "http";
}

function canonicalHostRedirect(request, url) {
  const host = requestHost(request, url);
  if (host !== APEX_HOST && host !== CANONICAL_HOST) return null;
  if (host === CANONICAL_HOST && !requestIsHttp(request, url)) return null;
  return Response.redirect(CANONICAL_ORIGIN + url.pathname + url.search, 301);
}

function redirectOrigin(request, url) {
  const host = requestHost(request, url);
  if (host === APEX_HOST || host === CANONICAL_HOST) return CANONICAL_ORIGIN;
  return url.origin;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const hostRedirect = canonicalHostRedirect(request, url);
    if (hostRedirect) return hostRedirect;

    const rawPath = url.pathname;
    const path = rawPath.replace(/\/$/, "") || "/";
    const lower = path.toLowerCase();
    const origin = redirectOrigin(request, url);

    if (lower === "/robots.txt" || lower === "/sitemap.xml") {
      const assetPath = lower === "/robots.txt" ? "/robots.txt" : "/sitemap.xml";
      const assetRes = await env.ASSETS.fetch(new Request(new URL(assetPath, origin), request));
      const assetType = assetRes.headers.get("content-type") || "";
      if (assetRes.ok && !assetType.includes("text/html")) {
        const headers = new Headers(assetRes.headers);
        headers.set(
          "content-type",
          lower === "/robots.txt"
            ? "text/plain; charset=utf-8"
            : "application/xml; charset=utf-8"
        );
        return new Response(assetRes.body, { status: 200, headers });
      }
    }

    // Corrected Goat & Seed photos are stored as base64 because this deployment
    // workflow cannot upload binary files through the GitHub connector.
    const correctedPhotos = {
      "/photos/banner-goat-upright.jpg": "banner-goat-upright-20270101",
      "/photos/yard-goat-tree-signs.jpg": "yard-goat-tree-signs-20270101",
    };
    if (Object.prototype.hasOwnProperty.call(correctedPhotos, lower) &&
        (request.method === "GET" || request.method === "HEAD")) {
      const etag = '"' + correctedPhotos[lower] + '"';
      const headers = {
        "content-type": "image/jpeg",
        "cache-control": "public, max-age=0, must-revalidate",
        "etag": etag,
      };
      if (request.headers.get("if-none-match") === etag) {
        return new Response(null, { status: 304, headers });
      }
      const suffixes = lower === "/photos/yard-goat-tree-signs.jpg"
        ? [".b64", ".b64.2", ".b64.3"]
        : [".b64"];
      let text = "";
      for (const suffix of suffixes) {
        const encoded = await env.ASSETS.fetch(new Request(new URL(lower + suffix, origin)));
        if (!encoded.ok) return new Response("Photo unavailable", { status: 502 });
        text += (await encoded.text()).trim();
      }
      const binary = atob(text);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      return new Response(request.method === "HEAD" ? null : bytes, { status: 200, headers });
    }

    const dest = redirects[lower];
    if (dest && dest.toLowerCase() !== lower) {
      return Response.redirect(new URL(dest + url.search, origin), 301);
    }

    const canon = canonicalByLower[lower];
    if (canon && canon !== path) {
      return Response.redirect(new URL(canon + url.search, origin), 301);
    }

    const assetRes = await env.ASSETS.fetch(request);
    if (assetRes.status !== 404) {
      return assetRes;
    }

    // Icon files stay asset responses. Do not swap a miss for the HTML 404 page.
    if (
      lower.startsWith("/photos/") ||
      lower.startsWith("/images/") ||
      lower === "/robots.txt" ||
      lower === "/sitemap.xml" ||
      lower === "/favicon.ico" ||
      lower === "/favicon.png" ||
      lower === "/favicon-32.png" ||
      lower === "/apple-touch-icon.png" ||
      lower === "/fav_src.png"
    ) {
      return assetRes;
    }

    const page = await env.ASSETS.fetch(new Request(new URL("/404.html", origin), request));
    const headers = new Headers(page.headers);
    headers.set("content-type", "text/html; charset=utf-8");
    return new Response(page.body, { status: 404, headers });
  },
};
