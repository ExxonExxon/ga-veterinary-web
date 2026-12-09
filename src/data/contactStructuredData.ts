// Structured data for the two secondary pages: /contact/ and /privacy/.
//
// src/contact.html and src/privacy.html each emit the same four base entities as
// the home page — Organization, WebPage, BreadcrumbList, WebSite — but WITHOUT
// the home page's `hasOfferCatalog`, so they cannot reuse `homeJsonLd` from
// structuredData.ts. The base set therefore lives here, once, and each page
// supplies only the values that differ (name, description, breadcrumb label).
//
// Every string is copied verbatim from the committed source pages. The page
// URLs are the Astro routes (/contact/, /privacy/) rather than the old
// /contact.html and /privacy.html, so each @id matches the canonical URL that
// BaseLayout derives from canonicalPath.

import { site } from './site';

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.urlWithSlash}#organization`,
  "name": "GA Medical Veterinary",
  "url": site.urlWithSlash,
  "logo": `${site.urlWithSlash}logo.png`,
  "description": "I design and build custom surgical devices and instruments for wildlife, marine mammals, fish, and birds.",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+61-421-238-399",
    "contactType": "sales",
    "email": "info@gamedical.com.au"
  },
  "sameAs": [
    "https://www.instagram.com/ga_veterinary/",
    "https://www.facebook.com/gamedicalveterinary/",
    "https://au.linkedin.com/in/giriusantanaitis"
  ]
};

const webSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.urlWithSlash}#website`,
  "name": "GA Medical Veterinary",
  "url": site.urlWithSlash
};

interface PageJsonLdOptions {
  /** Route with a trailing slash, e.g. '/contact/'. */
  path: string;
  /** WebPage name — the page's own title. */
  name: string;
  /** WebPage description — as written in the source page, not the meta one. */
  description: string;
  /** Breadcrumb label for this page. */
  breadcrumb: string;
}

/** Organization, WebPage, BreadcrumbList, WebSite — in the source page's order. */
export function baseJsonLd({ path, name, description, breadcrumb }: PageJsonLdOptions) {
  const url = new URL(path, site.urlWithSlash).href;

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    "url": url,
    "name": name,
    "description": description,
    "isPartOf": {
      "@type": "WebSite",
      "@id": `${site.urlWithSlash}#website`
    },
    "about": {
      "@id": `${site.urlWithSlash}#organization`
    }
  };

  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": site.urlWithSlash
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": breadcrumb,
        "item": url
      }
    ]
  };

  return [organization, webPage, breadcrumbList, webSite];
}

export const contactJsonLd = baseJsonLd({
  path: '/contact/',
  name: 'Contact GA Medical Veterinary | Custom Surgical Devices',
  description: 'Contact GA Medical Veterinary for custom surgical device inquiries.',
  breadcrumb: 'Contact',
});

export const privacyJsonLd = baseJsonLd({
  path: '/privacy/',
  name: 'Privacy Policy | GA Medical Veterinary',
  description:
    'GA Medical Veterinary privacy policy. Learn how we collect, use, and protect your personal information when you contact us or use our website.',
  breadcrumb: 'Privacy Policy',
});
