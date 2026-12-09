// Structured data for /projects/, rebuilt verbatim from the five ld+json blocks
// in the committed src/projects.html: Organization, WebPage, BreadcrumbList,
// ItemList (16 projects) and WebSite.
//
// The @id values keep the .html paths they are published under today. The
// Organization block here deliberately has no hasOfferCatalog — the home page
// entity carries that, this page's copy does not, so it is not reused from
// structuredData.ts. Nothing beyond what projects.html emitted is added.

export const projectsOrganization = {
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
  ]
};

export const projectsWebPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://gamedical.com.au/projects.html#webpage",
  "url": "https://gamedical.com.au/projects.html",
  "name": "Veterinary Engineering Projects | GA Medical Veterinary",
  "description": "Explore pioneering veterinary engineering projects including custom pelvic implants, micro fixation pins, laryngoscope blades, and surgical instruments for wildlife.",
  "isPartOf": {
    "@type": "WebSite",
    "@id": "https://gamedical.com.au/#website"
  },
  "about": {
    "@id": "https://gamedical.com.au/#organization"
  }
};

export const projectsBreadcrumbList = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://gamedical.com.au/projects.html#breadcrumb",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://gamedical.com.au/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Projects",
      "item": "https://gamedical.com.au/projects.html"
    }
  ]
};

export const projectsItemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://gamedical.com.au/projects.html#itemlist",
  "name": "Veterinary Engineering Projects",
  "description": "Custom surgical device projects for wildlife, marine mammals, reptiles, fish, and birds.",
  "numberOfItems": 16,
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Micro Skeletal Fixation Pins",
      "description": "Fixation pins for broken bones of small birds and animals."
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Custom Made Pelvic Implant",
      "description": "TPO pelvic implant designed to expand the pelvic cavity of a Sun Bear to reduce daily pain. Read more at orangutanfoundation.org.au"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Fragment Grasping Kocher Forceps",
      "description": "Re-engineered forceps for small fragments and implants."
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "Micro Laryngoscope Blades",
      "description": "Blades for small bird and animal endotracheal tubing."
    },
    {
      "@type": "ListItem",
      "position": 5,
      "name": "Micro Orthopaedic Pin Chuck",
      "description": "Precision pin chuck for controlled insertion of micro pins during orthopaedic procedures on small animals."
    },
    {
      "@type": "ListItem",
      "position": 6,
      "name": "Mini Orthopaedic Hand Chuck",
      "description": "Hand-operated chuck providing fine manual control over micro pins and wires during placement."
    },
    {
      "@type": "ListItem",
      "position": 7,
      "name": "Table Mounted Veterinary Gag",
      "description": "Gag with cheek dilators for Australian mammals."
    },
    {
      "@type": "ListItem",
      "position": 8,
      "name": "Micro External Skeletal Fixation Joints",
      "description": "Lightweight joints for bird wing fractures."
    },
    {
      "@type": "ListItem",
      "position": 9,
      "name": "Extra Long Hypodermic Needles",
      "description": "Needles for humane euthanasia of beached whales."
    },
    {
      "@type": "ListItem",
      "position": 10,
      "name": "High Friction ESF Connecting Rods",
      "description": "Rods to minimize bone malunion from fixation slippage."
    },
    {
      "@type": "ListItem",
      "position": 11,
      "name": "Extra Large Needle and PGA Suture Kits",
      "description": "Suture kits for Grey Nurse Shark surgery."
    },
    {
      "@type": "ListItem",
      "position": 12,
      "name": "Custom Made Laryngoscope",
      "description": "Laryngoscope for tight-gaped Australian mammals."
    },
    {
      "@type": "ListItem",
      "position": 13,
      "name": "Titanium Surgical Hook Retractors",
      "description": "Rust-proof retractors for marine animal surgery."
    },
    {
      "@type": "ListItem",
      "position": 14,
      "name": "Dolphin Dorsal Fin Corer",
      "description": "Corer for biopsies and GPS attachment."
    },
    {
      "@type": "ListItem",
      "position": 15,
      "name": "Avian Leg Bands",
      "description": "Custom identification bands for avian patients and wild bird populations."
    },
    {
      "@type": "ListItem",
      "position": 16,
      "name": "K-Wire Kit & Wire Gauge",
      "description": "Kirschner wire kit for orthopaedic fixation in small animals with gauge tool."
    }
  ]
};

export const projectsWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://gamedical.com.au/#website",
  "name": "GA Medical Veterinary",
  "url": "https://gamedical.com.au/"
};

export const projectsJsonLd = [
  projectsOrganization,
  projectsWebPage,
  projectsBreadcrumbList,
  projectsItemList,
  projectsWebSite,
];
