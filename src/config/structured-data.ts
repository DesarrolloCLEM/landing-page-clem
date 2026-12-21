import { contact, siteConfig, socialLinks } from "./site";

// schema.org entity of the clinic, used on the home page and /contacto/.
export const clinicId = `${siteConfig.url}/#hospital`;
export const websiteId = `${siteConfig.url}/#website`;

const city = { "@type": "City", name: contact.address.city } as const;

export const clinicStructuredData = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  "@id": clinicId,
  name: siteConfig.name,
  description: siteConfig.description,
  areaServed: city,
  availableLanguage: "es",
  alternateName: siteConfig.legalName,
  slogan: siteConfig.tagline,
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/brand/logo-horizontal.png`,
  image: `${siteConfig.url}/images/og/clinica-la-esperanza.jpg`,
  telephone: contact.phone.e164,
  email: contact.email.label,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${contact.address.street}, ${contact.address.neighborhood}`,
    addressLocality: contact.address.city,
    addressRegion: contact.address.region,
    addressCountry: contact.address.countryCode,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: contact.geo.latitude,
    longitude: contact.geo.longitude,
  },
  hasMap: contact.mapsUrl,
  // Emergency care is available around the clock.
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  medicalSpecialty: ["Emergency", "Surgical", "Pediatric", "Obstetric", "Gynecologic"],
  sameAs: socialLinks.map((social) => social.href),
} as const;

// schema.org entity of the site itself; it links the pages to the clinic that publishes them.
export const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  url: siteConfig.url,
  name: siteConfig.titleSuffix,
  inLanguage: "es-CO",
  publisher: { "@id": clinicId },
} as const;

const absolute = (path: string) => (path.startsWith("http") ? path : `${siteConfig.url}${path}`);

/** `BreadcrumbList` of a page; the current page is the last item and has no link. */
export function breadcrumbStructuredData(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href && { item: absolute(item.href) }),
    })),
  };
}

type ServiceInput = {
  name: string;
  description: string;
  path: string;
  image?: string;
  /** One offer per item: `price` in COP, or `null` when it is quoted on request. */
  offers?: { name: string; description?: string; price: number | null }[];
};

/** `Service` provided by the clinic in Montería, with an offer catalog when it has prices. */
export function serviceStructuredData({ name, description, path, image, offers }: ServiceInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absolute(path),
    ...(image && { image: absolute(image) }),
    provider: { "@id": clinicId },
    areaServed: city,
    ...(offers &&
      offers.length > 0 && {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name,
          itemListElement: offers.map((offer) => ({
            "@type": "Offer",
            ...(offer.price !== null && { price: offer.price, priceCurrency: "COP" }),
            itemOffered: {
              "@type": "Service",
              name: offer.name,
              ...(offer.description && { description: offer.description }),
            },
          })),
        },
      }),
  };
}
