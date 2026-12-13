const FALLBACK_IMAGE = "/icon/128.png";
const EPIC_IMAGE_HOST = "cdn1.epicgames.com";

// Card images load only from the stores' own image hosts. A feed that points
// anywhere else gets the extension icon instead of a request to that host.
const ALLOWED_IMAGE_HOSTS = new Set([
    "m.media-amazon.com",
    "images-na.ssl-images-amazon.com",
]);
const ALLOWED_IMAGE_SUFFIXES = [
    ".epicgames.com",
    ".steamstatic.com",
    ".gog-statics.com",
    ".indiegalacdn.com",
];

function isAllowedImageHost(hostname: string): boolean {
    return ALLOWED_IMAGE_HOSTS.has(hostname)
        || ALLOWED_IMAGE_SUFFIXES.some((suffix) => hostname.endsWith(suffix));
}

// Epic's feed links its full key art (1920x1080, about 700 KB); its CDN
// scales an image on request (about 14 KB). 320 px covers the card's 104 px
// at three times density.
export function cardImageUrl(img: string): string {
    if (!img || img === FALLBACK_IMAGE) return FALLBACK_IMAGE;
    let url: URL;
    try {
        url = new URL(img);
    } catch {
        return FALLBACK_IMAGE;
    }
    if (url.protocol !== "https:" || !isAllowedImageHost(url.hostname)) return FALLBACK_IMAGE;
    if (url.hostname !== EPIC_IMAGE_HOST || url.searchParams.has("resize")) return img;
    url.searchParams.set("resize", "1");
    url.searchParams.set("w", "320");
    url.searchParams.set("quality", "medium");
    return url.toString();
}
