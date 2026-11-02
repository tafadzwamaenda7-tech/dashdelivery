/**
 * Head metadata for search engines and link previews.
 *
 * The deployed site is a client-rendered SPA whose head carries a title and nothing else, so Google
 * writes its own snippets and a link shared on WhatsApp shows no picture. The rendered pages stay as
 * they are; this module adds only the markup that was missing.
 */

/**
 * Production origin, used even when the dev server answers on localhost. Crawlers resolve `og:url`
 * and `og:image` only when they are absolute, and the tags describe the deployed site.
 */
export const SITE_URL = "https://dashdelivery.co.zw";

const SITE_NAME = "Dash Delivery ZW";

/**
 * One title for all three routes, because the deployed site never touches `document.title` and its
 * tab reads the same string everywhere. Per-page naming lives in `ogTitle`, which is what previews
 * show.
 */
export const SITE_TITLE = "Dash Delivery ZW | Professional Delivery Services in Victoria Falls";

interface PageImage {
  /** Path relative to `public/`, e.g. `/imagee.jpg`. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface PageSeo {
  /** Route path used for `og:url` and the canonical link. */
  path: string;
  title: string;
  ogTitle: string;
  description: string;
  ogDescription: string;
  image: PageImage;
}

/**
 * The `meta` and `links` arrays for one route's `head`. The root route declares the shared defaults
 * and the router keeps the deepest match, so a page states only what differs.
 */
export function pageSeo(page: PageSeo) {
  const url = `${SITE_URL}${page.path}`;
  // Two of the three preview images are camera files whose names contain a space. Browsers tolerate
  // a raw space in a URL; crawlers do not.
  const image = `${SITE_URL}${encodeURI(page.image.src)}`;

  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:url", content: url },
      { property: "og:title", content: page.ogTitle },
      { property: "og:description", content: page.ogDescription },
      { property: "og:image", content: image },
      { property: "og:image:secure_url", content: image },
      { property: "og:image:width", content: String(page.image.width) },
      { property: "og:image:height", content: String(page.image.height) },
      { property: "og:image:alt", content: page.image.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: page.ogTitle },
      { name: "twitter:description", content: page.ogDescription },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/**
 * `LocalBusiness` rather than `Organization`, because this is a place-bound service in a single town.
 * Only facts the pages themselves publish are encoded: no street address, coordinates, opening hours
 * or rating values were ever stated, so none are invented here.
 */
export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  description:
    "Food, grocery, parcel, document and errand delivery across Victoria Falls, handled personally from just $3.",
  url: `${SITE_URL}/`,
  telephone: "+263775748233",
  email: "dashdelivery@gmail.com",
  priceRange: "$3+",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Victoria Falls",
    addressCountry: "ZW",
  },
  areaServed: { "@type": "Place", name: "Victoria Falls, Zimbabwe" },
  sameAs: ["https://wa.me/263775748233"],
};
