// Structured data for the home page, ported verbatim from the committed
// src/index.html. One entity per export so later pages can reuse or extend them.

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://gamedical.com.au/#organization",
  "name": "GA Medical Veterinary",
  "url": "https://gamedical.com.au/",
  "logo": "https://gamedical.com.au/logo.png",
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
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Veterinary Surgical Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Custom Surgical Instruments",
          "description": "Animal-specific surgical instruments for wildlife, marine mammals, fish, and birds."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Orthopaedic Implants & External Fixation",
          "description": "Custom orthopaedic implants and fixation devices for animals."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Custom Laryngoscopes",
          "description": "Custom laryngoscopes for tubing patients with various gapes."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Consumable Kits & Instruments",
          "description": "Custom consumable devices including sterile suture kits."
        }
      }
    ]
  }
};

export const webPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://gamedical.com.au/#webpage",
  "url": "https://gamedical.com.au/",
  "name": "GA Medical Veterinary | Custom Surgical Devices for Wildlife",
  "description": "I design and build custom surgical devices for wildlife, marine mammals, fish, and birds.",
  "isPartOf": {
    "@type": "WebSite",
    "@id": "https://gamedical.com.au/#website"
  },
  "about": {
    "@id": "https://gamedical.com.au/#organization"
  }
};

export const breadcrumbList = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://gamedical.com.au/#breadcrumb",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://gamedical.com.au/"
    }
  ]
};

export const webSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://gamedical.com.au/#website",
  "name": "GA Medical Veterinary",
  "url": "https://gamedical.com.au/"
};

export const homeJsonLd = [organization, webPage, breadcrumbList, webSite];
