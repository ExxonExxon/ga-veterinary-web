// JSON-LD graph for an instrument page: the shared base entities plus one
// Product node built only from the page's own visible copy.
//
// No `offers`, price, availability or aggregateRating: the site publishes none
// of them, and inventing a price would be a false commercial claim.
import { site } from './site';
import { baseJsonLd } from './contactStructuredData';
import type { Instrument } from './instruments';

export function instrumentJsonLd(instrument: Instrument, pageTitle: string) {
  const url = new URL(`/${instrument.slug}/`, site.urlWithSlash).href;

  const product = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    "name": instrument.name,
    "description": instrument.schema.description,
    "url": url,
    "category": instrument.schema.category,
    ...(instrument.schema.material ? { "material": instrument.schema.material } : {}),
    "image": instrument.images.map((image) => new URL(image.src, site.urlWithSlash).href),
    "brand": {
      "@type": "Brand",
      "name": site.name
    },
    "manufacturer": {
      "@id": `${site.urlWithSlash}#organization`
    }
  };

  return [
    ...baseJsonLd({
      path: `/${instrument.slug}/`,
      name: pageTitle,
      description: instrument.schema.description,
      breadcrumb: instrument.name,
    }),
    product,
  ];
}
