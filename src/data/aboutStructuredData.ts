// Structured data for /about/, rebuilt field for field from the committed
// src/about.html. The graph is larger than the home page's: Organization,
// Person, LocalBusiness, an ItemList of six NewsArticle entries, WebPage,
// BreadcrumbList and WebSite.
//
// The @id values and every field are kept exactly as authored, except that the
// page-scoped @id/url values use the Astro route /about/ rather than the old
// /about.html, so they match the canonical URL BaseLayout emits. Two
// differences from src/data/structuredData.ts are deliberate: this Organization
// has no hasOfferCatalog, and this WebPage and BreadcrumbList point at /about/,
// not the site root.

import { site } from './site';
// Imported for their built URLs. Astro emits these under /_astro/ with a
// content hash, so the schema points at a file the deployed site actually
// serves instead of the unserved /src/assets/ path the old markup used.
import portrait from '../assets/images/girius-portrait.jpg';
import news1 from '../assets/images/news1.jpg';
import news2 from '../assets/images/news2.webp';
import news3 from '../assets/images/news3.jpg';
import news4 from '../assets/images/news4.webp';
import news5 from '../assets/images/news5.webp';
import news6 from '../assets/images/news6.webp';
export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  "name": "GA Medical Veterinary",
  "url": `${site.url}/`,
  "logo": `${site.url}/logo.png`,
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

export const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  "name": "Girius Antanaitis",
  "givenName": "Girius",
  "familyName": "Antanaitis",
  "jobTitle": "Founder & Managing Director",
  "description": "Industrial designer creating custom surgical instruments for wildlife, marine mammals, fish, and birds.",
  "url": `${site.url}/`,
  "image": `${new URL(portrait.src, site.urlWithSlash).href}`,
  "sameAs": [
    "https://www.instagram.com/ga_veterinary/",
    "https://www.facebook.com/gamedicalveterinary/",
    "https://au.linkedin.com/in/giriusantanaitis"
  ],
  "worksFor": {
    "@id": `${site.url}/#organization`
  }
};

export const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#localbusiness`,
  "name": "GA Medical Veterinary",
  "url": `${site.url}/`,
  "image": `${site.url}/logo.png`,
  "description": "Custom surgical device design and manufacturing for wildlife, marine mammals, fish, and birds.",
  "email": "info@gamedical.com.au",
  "telephone": "+61-421-238-399",
  "address": {
    "@type": "PostalAddress",
    "postOfficeBoxNumber": "243",
    "addressLocality": "Balwyn North",
    "addressRegion": "Victoria",
    "postalCode": "3104",
    "addressCountry": "AU"
  },
  "areaServed": [
    {
      "@type": "Country",
      "name": "Australia"
    },
    "Worldwide"
  ],
  "sameAs": [
    "https://www.instagram.com/ga_veterinary/",
    "https://www.facebook.com/gamedicalveterinary/",
    "https://au.linkedin.com/in/giriusantanaitis"
  ],
  "parentOrganization": {
    "@id": `${site.url}/#organization`
  },
  "founder": {
    "@id": `${site.url}/#person`
  }
};

export const newsItemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${site.url}/about/#news`,
  "name": "GA Veterinary in the News",
  "description": "News articles about GA Medical Veterinary",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "item": {
        "@type": "NewsArticle",
        "headline": "Australian Geographic: Wombat dental gags and monster whale needles",
        "url": "https://www.australiangeographic.com.au/topics/wildlife/2021/12/wombat-dental-gags-and-monster-whale-needles-meet-the-designer-developing-life-saving-tools-for-our-wildlife/",
        "image": `${new URL(news1.src, site.urlWithSlash).href}`,
        "publisher": {
          "@type": "Organization",
          "name": "Australian Geographic"
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 2,
      "item": {
        "@type": "NewsArticle",
        "headline": "Vet Practice Magazine: Girius Antanaitis likes tooling around",
        "url": "https://www.vetpracticemag.com.au/girius-antanaitis-likes-tooling-around/",
        "image": `${new URL(news2.src, site.urlWithSlash).href}`,
        "publisher": {
          "@type": "Organization",
          "name": "Vet Practice Magazine"
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 3,
      "item": {
        "@type": "NewsArticle",
        "headline": "Orangutan Foundation: Operation Sun Bear Borneo",
        "url": "https://orangutanfoundation.org.au/operation-sun-bear-borneo/",
        "image": `${new URL(news3.src, site.urlWithSlash).href}`,
        "publisher": {
          "@type": "Organization",
          "name": "Orangutan Foundation International Australia"
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 4,
      "item": {
        "@type": "NewsArticle",
        "headline": "LRT: Girius Antanaitis on how he heals whales and wombats",
        "url": "https://www.lrt.lt/naujienos/laisvalaikis/13/1109158/lokiukes-gyvybe-isgelbejes-girius-antanaitis-kaunieciams-papasakos-apie-tai-kaip-gydo-banginius-ir-vombatus",
        "image": `${new URL(news4.src, site.urlWithSlash).href}`,
        "publisher": {
          "@type": "Organization",
          "name": "LRT"
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 5,
      "item": {
        "@type": "NewsArticle",
        "headline": "Vilnius Academy of Arts: Veterinary Medicine Design Lecture",
        "url": "https://www.vda.lt/lt/dizaino-inovaciju-centras/naujienos/naujienos/po-itin-sekmingos-diagnoze-dizaino-veterinarija-premjeros-paskaitos-pakartojimas-kaune",
        "image": `${new URL(news5.src, site.urlWithSlash).href}`,
        "publisher": {
          "@type": "Organization",
          "name": "Vilnius Academy of Arts"
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 6,
      "item": {
        "@type": "NewsArticle",
        "headline": "15min: Lithuanian inventor creates lifesaving animal instruments",
        "url": "https://www.15min.lt/gyvenimas/naujiena/pokalbiai/australijos-lietuvio-israsti-medicininiai-instrumentai-gelbsti-gyvunus-sukure-ir-adata-banginiui-1040-1108520#_",
        "image": `${new URL(news6.src, site.urlWithSlash).href}`,
        "publisher": {
          "@type": "Organization",
          "name": "15min"
        }
      }
    }
  ]
};

export const webPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${site.url}/about/#webpage`,
  "url": `${site.url}/about/`,
  "name": "About GA Medical Veterinary | Custom Wildlife Surgical Devices",
  "description": "Learn about Girius Antanaitis and how industrial design expertise is applied to create custom surgical instruments for wildlife.",
  "isPartOf": {
    "@type": "WebSite",
    "@id": `${site.url}/#website`
  },
  "about": {
    "@id": `${site.url}/#organization`
  }
};

export const breadcrumbList = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${site.url}/about/#breadcrumb`,
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": `${site.url}/`
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "About",
      "item": `${site.url}/about/`
    }
  ]
};

export const webSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  "name": "GA Medical Veterinary",
  "url": `${site.url}/`
};

// Emitted in the same order as the home page graph.
export const aboutJsonLd = [
  organization,
  person,
  localBusiness,
  newsItemList,
  webPage,
  breadcrumbList,
  webSite,
];
