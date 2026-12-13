// The six instrument pages preserved from the legacy WordPress site, in one
// place. Each record carries the page copy, the specification rows and the
// values the Product schema is allowed to state.
//
// Provenance: every paragraph, feature and specification below is taken from
// the client's own live page at https://gamedical.com.au (fetched 2026-12-10)
// or from the committed project card in src/data/projects.ts. Nothing is
// inferred or added. Claims that are commercial or regulatory in nature
// (certification, patent status, availability) are reproduced only where the
// legacy page already published them, and are listed for pre-launch
// confirmation in docs/legacy-claims-review-2026-12-10.md.
//
// Legacy source paths are the same as the new routes, by design: the URLs keep
// working after cutover.

import boneLeverImage from '../assets/images/instruments/bone-lever.webp';
import craniotomyHookImage from '../assets/images/instruments/craniotomy-hook.webp';
import craniotomyDimensions from '../assets/images/instruments/craniotomy-hook-dimensions.webp';
import retractorImage from '../assets/images/instruments/soft-tissue-retractor.webp';
import retractorOpenImage from '../assets/images/instruments/soft-tissue-retractor-open.webp';
import needlesImage from '../assets/images/projects/whale-needles.webp';
import forcepsImage from '../assets/images/projects/forceps.webp';
import gagImage from '../assets/images/projects/gag.webp';
import koalaDentalImage from '../assets/images/general/koala-dental.webp';

export interface InstrumentSpec {
  label: string;
  value: string;
}

export interface InstrumentList {
  title: string;
  items: string[];
}

export interface InstrumentImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Instrument {
  /** Route segment. The page lives at /${slug}/ and the legacy URL was the same. */
  slug: string;
  /** Product name and related-link label. */
  name: string;
  /** h1. HTML allowed, matching the site's italic emphasis pattern. */
  heading: string;
  /** <title>, 30-65 chars, unique. */
  metaTitle: string;
  /** Meta description, 140-155 chars, unique, factual. */
  metaDescription: string;
  /** Hero lede. */
  lede: string;
  /** Body paragraphs, in order. Plain text. */
  paragraphs: string[];
  lists: InstrumentList[];
  /** Definition-list specification rows, shown in a Card. */
  specs: InstrumentSpec[];
  images: InstrumentImage[];
  /** Slug of the instrument this page links to, if any. */
  related: string[];
  /** Product schema values. Only fields the copy above supports. */
  schema: {
    description: string;
    category: string;
    material?: string;
  };
  /** Optional pull quote: text plus attribution from the legacy page. */
  quote?: { text: string; name: string; credential: string };
}

export const instruments: Instrument[] = [
  {
    slug: 'bone-lever',
    name: 'Lane Trethowan Bone Lever',
    heading: 'Lane Trethowan Bone Lever',
    metaTitle: 'Lane Trethowan Bone Lever | GA Medical Veterinary',
    metaDescription:
      'A Lane Trethowan-type bone lever with a forged shaft, special hardening and a contoured handle, built to resist bending in orthopaedic surgical use.',
    lede: 'A stiffer, thicker Lane Trethowan-type bone lever, developed with Australian orthopaedic surgeons to solve a lever that bends.',
    paragraphs: [
      'The brief came from surgeons: poorly made Lane Trethowan bone levers have a tendency to bend during orthopaedic procedures. This one is manufactured from custom proprietary forgings with more material added, then put through a special hardening process, so it stays stiff under load.',
      'It was developed in conjunction with Australian orthopaedic surgeons. The handle is contoured for control and comfort, the mid-handle shaft is thicker, and the length was increased slightly for both surgeon preference and the general increase in patient size.',
      'The tip is smooth and rounded to reduce the potential for tissue damage, and every lever is hand finished.',
    ],
    lists: [
      {
        title: 'Features',
        items: [
          'Special hardening process for added stiffness',
          'Increased resistance to bending',
          'Custom forging with added material for extra strength',
          'Smooth tip to reduce potential tissue damage',
          'Contoured handle for ergonomic control and comfort',
          'Increased leverage control',
          'Increased mid-handle shaft thickness',
          'Length optimised from surgeon feedback',
          'Hand finished',
        ],
      },
    ],
    specs: [
      { label: 'Type', value: 'Bone lever, bone elevator' },
      { label: 'Material', value: 'French stainless steel' },
      { label: 'Length', value: '225 mm (8-13/16 in)' },
      { label: 'Tip', value: 'Rounded, blunt' },
      { label: 'Construction', value: 'Single piece' },
      { label: 'Sterilisation', value: 'Autoclavable' },
      { label: 'Finish', value: 'Hand finished' },
      { label: 'Certification', value: 'CE certified, TGA certified' },
      { label: 'Price', value: 'Quoted on enquiry' },
    ],
    images: [
      {
        src: boneLeverImage.src,
        alt: 'Lane Trethowan bone lever with a contoured handle',
        width: boneLeverImage.width,
        height: boneLeverImage.height,
      },
    ],
    related: ['craniotomyhook', 'retractor'],
    schema: {
      description:
        'A Lane Trethowan-type orthopaedic bone lever with a custom-forged, hardened shaft, contoured handle and rounded tip.',
      category: 'Orthopaedic bone lever',
      material: 'French stainless steel',
    },
  },

  {
    slug: 'craniotomyhook',
    name: 'Titanium Craniotomy Hooks',
    heading: 'Titanium Craniotomy Hooks',
    metaTitle: 'Titanium Craniotomy Hooks & Scalp Retractors | GA Medical',
    metaDescription:
      'Solid Grade 23 titanium craniotomy hooks and scalp retractors: reusable, autoclavable and hand polished, with custom sizes and shapes made to order.',
    lede: 'Fully reusable fish-hook retractors in solid implant-grade titanium, for procedures where a plated hook could flake.',
    paragraphs: [
      'Every hook is made from solid Grade 23 titanium wire stock, not plated, and hand polished close to a mirror finish after processing. Where a plated hook carries the risk of the coating flaking, these are the same metal all the way through.',
      'The eyelet can be tied off with sterile sutures, silicone tube or similar, then attached to a table frame, a fixed retractor system, or clamped to a sterile drape. The hook holds the exposure instead of a hand.',
      'If the size or shape we stock does not suit the procedure, the hook can be modified, or the exact size fabricated, for low to high volume orders.',
    ],
    lists: [
      {
        title: 'Features',
        items: [
          'Solid Grade 23 titanium (6Al-4V ELI), not plated',
          'Reusable',
          'Autoclavable',
          'Excellent corrosion resistance',
          'Lower reaction to skin than stainless steel',
          'Implant grade, with excellent biocompatibility',
          'Tempered with allowable flexibility',
          'Hand polished close to a mirror finish',
        ],
      },
      {
        title: 'Uses',
        items: [
          'Craniotomy procedures',
          'Keyhole surgery',
          'Thymectomies',
          'Abdominal procedures',
          'Various general surgical procedures',
          'General veterinary surgery',
          'Large mammal surgery',
          'Marine mammal surgery',
          'Fish surgery',
        ],
      },
    ],
    specs: [
      { label: 'Material', value: 'Grade 23 titanium (6Al-4V ELI)' },
      { label: 'Construction', value: 'Solid wire, not plated' },
      { label: 'Finish', value: 'Hand polished, close to a mirror finish' },
      { label: 'Sterilisation', value: 'Autoclavable' },
      { label: 'Reuse', value: 'Fully reusable' },
      { label: 'Height', value: '20 mm' },
      { label: 'Length', value: '55 mm' },
      { label: 'Thickness', value: '1.5 mm' },
      { label: 'Point depth', value: '20 mm' },
      { label: 'Eyelet', value: '2.5 mm' },
      { label: 'Sizes', value: 'Stock sizes, plus custom sizes and shapes' },
      { label: 'Price', value: 'Quoted on enquiry' },
    ],
    images: [
      {
        src: craniotomyHookImage.src,
        alt: 'Titanium craniotomy hook with a fish-hook tip',
        width: craniotomyHookImage.width,
        height: craniotomyHookImage.height,
      },
      {
        src: craniotomyDimensions.src,
        alt: 'Craniotomy hook dimensions: 20 mm height, 55 mm length, 1.5 mm thickness, 20 mm point depth and a 2.5 mm eyelet',
        width: craniotomyDimensions.width,
        height: craniotomyDimensions.height,
      },
    ],
    related: ['bone-lever', 'retractor'],
    schema: {
      description:
        'A reusable, autoclavable fish-hook craniotomy retractor made from solid Grade 23 titanium wire and hand polished.',
      category: 'Craniotomy hook, scalp retractor',
      material: 'Grade 23 titanium (6Al-4V ELI)',
    },
  },

  {
    slug: 'needles',
    name: 'Custom Hypodermic Needles',
    heading: 'Custom Hypodermic Needles',
    metaTitle: 'Custom Hypodermic Needles | Cetacean Kits | GA Medical',
    metaDescription:
      'Custom hypodermic needles, including cetacean intracardiac euthanasia kits with 800-1000 mm needles, closed trocar tips and a washable carry case option.',
    lede: 'Custom hypodermic needles, including the cetacean euthanasia kits developed with marine response units in Australia.',
    paragraphs: [
      'The cetacean intracardiac euthanasia kits were developed for various marine response units in Australia and are suitable for a range of cetacean species. Needles run from 800 mm to 1000 mm with a closed trocar tip, and the kit is available with a washable carry case. Custom sizes can be supplied.',
      'If you are after a specialised custom hypodermic needle for any other application, enquire with the procedure and the dimensions you need.',
    ],
    lists: [
      {
        title: 'Cetacean kit',
        items: [
          'Needles from 800 mm to 1000 mm',
          'Closed trocar tip',
          'Suitable for a range of cetacean species',
          'Washable carry case available with the kit',
          'Custom sizes available',
        ],
      },
    ],
    specs: [
      { label: 'Application', value: 'Cetacean intracardiac euthanasia, plus custom needle requirements' },
      { label: 'Needle length', value: '800-1000 mm (cetacean kits)' },
      { label: 'Tip', value: 'Closed trocar' },
      { label: 'Carry case', value: 'Washable case available with the kit' },
      { label: 'Custom sizes', value: 'Available' },
      { label: 'Price', value: 'Quoted on enquiry' },
    ],
    images: [
      {
        src: needlesImage.src,
        alt: 'Cetacean hypodermic needle kit with its carry case',
        width: needlesImage.width,
        height: needlesImage.height,
      },
    ],
    related: ['kocher-forceps', 'vgag'],
    schema: {
      description:
        'Custom hypodermic needles, including a cetacean intracardiac euthanasia kit with 800-1000 mm needles and a closed trocar tip.',
      category: 'Hypodermic needles',
    },
  },

  {
    slug: 'retractor',
    name: 'Hand-Held Soft Tissue Retractor',
    heading: 'Hand-Held Soft Tissue Retractor',
    metaTitle: 'Hand-Held Soft Tissue Retractor | GA Medical Veterinary',
    metaDescription:
      'A hand-held soft tissue retractor that does the work of two Langenbeck retractors, with interchangeable blades and variable retraction in one hand.',
    lede: 'One hand, two retractors worth of exposure, and a free hand for the rest of the procedure.',
    paragraphs: [
      'The retractor is held in one hand and performs the task of two single-bladed retractors. That frees the assistant for other work, and it lets a surgeon working alone use two retractors at once in a single instrument.',
      'The widest opening of the blades sits inside the wound, which is what gives the retractor the potential to work through a relatively smaller incision while still reaching deeper tissue around the apices. Retraction distance is variable either side of the apex, or anywhere laterally along the incision, which helps where excess subcutaneous fat makes exposure difficult.',
      'It is designed for momentary wound exposure and can be used for extended periods, because spreading the blades does not take a large amount of force. The interchangeable blade attachment allows simple, safe and fast intra-operative blade changes without tools, and single-use blade attachments can be supplied by special order.',
    ],
    lists: [
      {
        title: 'Key advantages',
        items: [
          'Held in one hand, it performs the task of two single-bladed retractors, leaving a free hand',
          'Provides the potential for a relatively smaller incision, because the widest opening of the blades is inside the wound',
          'Retracts tissue at the apex, either side of it, or laterally along the incision, at variable distances',
          'Useful on overweight or obese patients where there is excess subcutaneous fatty tissue',
          'Designed for momentary exposure, but usable for extended periods without large force',
          'Interchangeable blades, changed intra-operatively without tools',
          'Single-use blade attachments available by special order',
        ],
      },
      {
        title: 'Scope of use',
        items: [
          'Orthopaedic surgery',
          'Trauma surgery',
          'General surgery',
          'Overweight and obese patients',
          'Ballistic trauma exploration and debridement',
          'Field, mobile and portable hospitals',
          'Forward surgical teams',
        ],
      },
    ],
    specs: [
      { label: 'Material', value: 'Surgical grade hardened stainless steel' },
      { label: 'Configuration', value: 'Hand held, one instrument with interchangeable blades' },
      { label: 'Blades', value: 'Interchangeable without tools; single-use options by special order' },
      { label: 'Modification', value: 'Blades can be modified to suit a procedure' },
      { label: 'IP status', value: 'Proprietary design, patent granted in multiple jurisdictions' },
      { label: 'Certification', value: 'CE, FDA, TGA' },
      { label: 'Price', value: 'By agreement' },
    ],
    images: [
      {
        src: retractorImage.src,
        alt: 'Hand-held soft tissue retractor, blades closed',
        width: retractorImage.width,
        height: retractorImage.height,
      },
      {
        src: retractorOpenImage.src,
        alt: 'Hand-held soft tissue retractor with the blades open',
        width: retractorOpenImage.width,
        height: retractorOpenImage.height,
      },
    ],
    related: ['craniotomyhook', 'kocher-forceps'],
    quote: {
      text: 'I see it becoming a commonly used surgical device. It has significant use for assisting the exposure of a surgical wound.',
      name: 'Mr Bernard Lynch',
      credential: 'FRACS, FAOrthA, Orthopaedic Surgeon, Victoria, Australia',
    },
    schema: {
      description:
        'A hand-held soft tissue retractor that performs the task of two single-bladed retractors, with interchangeable blades.',
      category: 'Soft tissue retractor',
      material: 'Surgical grade hardened stainless steel',
    },
  },

  {
    slug: 'kocher-forceps',
    name: 'Fragment Grasping Kocher Forceps',
    heading: 'Fragment Grasping Kocher Forceps',
    metaTitle: 'Fragment Grasping Kocher Forceps | GA Medical Veterinary',
    metaDescription:
      'Kocher forceps re-engineered to manipulate small fragments and implants without deforming the tool, made to order for veterinary and surgical work.',
    lede: 'Kocher forceps re-engineered for small fragments, so the tool keeps its shape while it holds them.',
    paragraphs: [
      'A re-engineered version of the Kocher forceps, made for manipulating small fragments and implants during a procedure without deforming the tool.',
      'If a case needs a different length, jaw or tip, existing instruments can be modified or a version developed for it.',
    ],
    lists: [],
    specs: [
      { label: 'Type', value: 'Fragment grasping forceps, Kocher pattern' },
      { label: 'Use', value: 'Manipulating small fragments and implants' },
      { label: 'Customisation', value: 'Variants made to order' },
      { label: 'Price', value: 'Quoted on enquiry' },
    ],
    images: [
      {
        src: forcepsImage.src,
        alt: 'Fragment grasping Kocher forceps',
        width: forcepsImage.width,
        height: forcepsImage.height,
      },
    ],
    related: ['retractor', 'needles'],
    schema: {
      description:
        'A re-engineered Kocher forceps for manipulating small fragments and implants without deforming the tool.',
      category: 'Surgical forceps',
    },
  },

  {
    slug: 'vgag',
    name: 'SAGE Veterinary Gag',
    heading: 'SAGE Veterinary Gag',
    metaTitle: 'SAGE Veterinary Gag | Table-Mounted Oral Gag | GA Medical',
    metaDescription:
      'The SAGE veterinary gag is a table-mounted oral gag with cheek dilators that holds a wombat or macropod mouth open for dental work, hands free.',
    lede: 'A table-mounted gag that holds the mouth open at a set exposure, so the veterinarian works with both hands.',
    paragraphs: [
      'The SAGE Veterinary Gag is the result of a year of testing and development with Zoos Victoria, the Australian Wildlife Health Centre and input from their veterinarians and nursing staff.',
      'It was developed to stop nursing staff holding open the jaws of wombats and macropods by hand while also monitoring breathing and heart rate and assisting the veterinarian. The gag takes over that job and gives the veterinarian stable, unrestricted access to the mouth, including the rear molars.',
      'After various models and prototypes, the result is a proprietary table-mounted gag that continues to be refined as it is used. Each gag is finished, assembled and quality control checked in Australia, and can be modified to suit a specific patient or clinic.',
    ],
    lists: [
      {
        title: 'Benefits',
        items: [
          'Deep oral access',
          'Reduced user fatigue',
          'Stable and secure patient position',
          'Simple, fast intra-procedural repositioning of table height and oral exposure',
          'Gag bars act as an instrument rest for precise control',
          'Suitable for various medium-sized mammals',
        ],
      },
      {
        title: 'Attributes',
        items: [
          'Secure, rigid table',
          'Easy to set up',
          'High-duty engineering polymer 20 mm bed',
          'Table raising mechanism with secure dual locks',
          'Integrated carry handle',
          'Table-to-base-plate locking for safe transport',
          'Quick release in case of emergency',
          'Dual gag opening mechanism for precise exposure',
          'Integrated cheek dilators as an option, in various sizes',
          'Table size suits various heat mats',
        ],
      },
      {
        title: 'Facts',
        items: [
          'Australian designed and developed',
          'Developed with veterinary professionals, with user and patient outcomes as priority',
          'Finished, assembled and quality control checked in Australia',
          'Initially developed for diprotodonts: wombats, macropods and their relatives',
          'Patent pending',
        ],
      },
    ],
    specs: [
      { label: 'Configuration', value: 'Table-mounted gag with dual opening mechanism' },
      { label: 'Bed', value: 'High-duty engineering polymer, 20 mm' },
      { label: 'Cheek dilators', value: 'Optional, in various sizes' },
      { label: 'Table height', value: 'Raising mechanism with dual locks' },
      { label: 'Transport', value: 'Integrated carry handle, table-to-base-plate lock' },
      { label: 'Price', value: 'On application' },
    ],
    images: [
      {
        src: gagImage.src,
        alt: 'Koala anaesthetised with the SAGE veterinary gag holding its mouth open during a dental procedure',
        width: gagImage.width,
        height: gagImage.height,
      },
      {
        src: koalaDentalImage.src,
        alt: 'Koala under anaesthetic on a veterinary table during a dental procedure',
        width: koalaDentalImage.width,
        height: koalaDentalImage.height,
      },
    ],
    related: ['needles', 'retractor'],
    schema: {
      description:
        'A table-mounted veterinary oral gag with an optional cheek dilator, developed for holding the mouth open on wombats, macropods and other medium-sized mammals.',
      category: 'Veterinary oral gag',
    },
  },
];

export const instrumentBySlug = (slug: string): Instrument => {
  const found = instruments.find((instrument) => instrument.slug === slug);
  if (!found) throw new Error(`Unknown instrument: ${slug}`);
  return found;
};
