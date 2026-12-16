import { company, services } from "@/lib/site";

const BRAND = "P.S.C. Edilizia Moderna";

export const siteUrl = "https://www.pscediliziamodernasrl.it";

export const publicPaths = [
  "/",
  "/chi-siamo",
  "/servizi",
  "/certificazioni",
  "/lavori",
  "/contatti",
  ...services.map((service) => `/${service.slug}`),
];

export function absoluteUrl(path: string) {
  if (path === "/" || path === "") return `${siteUrl}/`;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageHead(title: string, description: string, path: string) {
  const fullTitle = title.includes(BRAND) ? title : `${title} — ${BRAND}`;
  const url = absoluteUrl(path);
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "it_IT" },
      { property: "og:site_name", content: BRAND },
      { property: "og:url", content: url },
      { property: "og:image", content: absoluteUrl("/PSC_logo_blue@300x.png") },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: company.legalName,
    alternateName: company.name,
    url: `${siteUrl}/`,
    telephone: "+393500298060",
    email: company.email,
    vatID: `IT${company.vat}`,
    image: absoluteUrl("/PSC_logo_blue@300x.png"),
    logo: absoluteUrl("/PSC_logo_blue@300x.png"),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address,
      addressLocality: company.city,
      postalCode: company.zip,
      addressRegion: "Monza e Brianza",
      addressCountry: "IT",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: company.lat,
      longitude: company.lng,
    },
    areaServed: ["Lissone", "Monza e Brianza", "Lombardia"],
    sameAs: [company.instagram, company.facebook],
    knowsAbout: services.map((service) => service.title),
  };
}

export function serviceJsonLd(service: { title: string; lead: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.lead,
    serviceType: service.title,
    url: absoluteUrl(`/${service.slug}`),
    areaServed: ["Lissone", "Monza e Brianza"],
    provider: {
      "@type": "GeneralContractor",
      name: company.legalName,
      url: `${siteUrl}/`,
      telephone: "+393500298060",
      address: {
        "@type": "PostalAddress",
        streetAddress: company.address,
        addressLocality: company.city,
        postalCode: company.zip,
        addressCountry: "IT",
      },
    },
  };
}
