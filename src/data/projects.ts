// The 16 project cards and the catalogue card on /projects/, in page order.
// Copy is verbatim from the committed src/projects.html. Card blurbs are stored
// as HTML because one of them carries an inline external link; the page renders
// them with set:html, exactly as SectionHead does for headings.
//
// width/height are the literals the hand-written HTML declared, not the files'
// intrinsic sizes — the grid crops with object-cover, so they only need to keep
// the aspect ratio the card was tuned against.

import fixationPins from '../assets/images/projects/fixation-pins.jpg';
import sunBearImplant from '../assets/images/projects/sun-bear-implant.jpg';
import forceps from '../assets/images/projects/forceps.webp';
import laryngoscopeBlades from '../assets/images/projects/laryngoscope-blades.webp';
import pinVice from '../assets/images/projects/pin-vice.jpg';
import handChuck from '../assets/images/projects/hand-chuck.jpg';
import gag from '../assets/images/projects/gag.webp';
import fixationJoints from '../assets/images/projects/fixation-joints.webp';
import whaleNeedles from '../assets/images/projects/whale-needles.webp';
import connectingRod from '../assets/images/projects/connecting-rod.webp';
import sutureKit from '../assets/images/projects/suture-kit.jpg';
import laryngoscopeFull from '../assets/images/projects/laryngoscope-full.jpg';
import hookRetractor from '../assets/images/projects/hook-retractor.jpg';
import dolphinCorer from '../assets/images/projects/dolphin-corer.jpg';
import avianLegBands from '../assets/images/projects/avian-leg-bands.webp';
import kWireKit from '../assets/images/projects/k-wire-kit.webp';

import catalogueCover from '../assets/images/products/catalogue-cover.webp';

import { links } from './site';

export interface Project {
  /** Card heading and the lightbox caption (the image alt). */
  title: string;
  /** Blurb, as HTML. */
  body: string;
  /** Instrument page for this card, when the card is that exact instrument. */
  href?: string;
  image: ImageMetadata;
  width: number;
  height: number;
}

export const projects: Project[] = [
  {
    title: 'Micro Skeletal Fixation Pins',
    body: 'For broken bones in the smallest birds and animals. The pins are antibacterial and unusually strong.',
    image: fixationPins,
    width: 800,
    height: 450,
  },
  {
    title: 'Custom Made Pelvic Implant',
    body: `TPO pelvic implant designed to expand the pelvic cavity of a Sun Bear to reduce daily pain. <a href="${links.sunBearCaseStudy}" target="_blank" rel="noopener noreferrer" class="text-ink font-semibold underline decoration-accent/30 underline-offset-2 hover:decoration-accent transition-all">Read more at orangutanfoundation.org.au</a>`,
    image: sunBearImplant,
    width: 800,
    height: 450,
  },
  {
    title: 'Fragment Grasping Kocher Forceps',
    body: 'Re-engineered forceps for manipulating small fragments and implants without deforming the tool.',
    href: '/kocher-forceps/',
    image: forceps,
    width: 800,
    height: 450,
  },
  {
    title: 'Micro Laryngoscope Blades',
    body: 'Developed for small bird and animal endotracheal tubing and oral examination.',
    image: laryngoscopeBlades,
    width: 800,
    height: 450,
  },
  {
    title: 'Micro Orthopaedic Pin Chuck',
    body: 'Pin chuck for controlled insertion of micro pins during orthopaedic procedures on small animals.',
    image: pinVice,
    width: 800,
    height: 450,
  },
  {
    title: 'Mini Orthopaedic Hand Chuck',
    body: 'Hand-operated chuck providing fine manual control over micro pins and wires during placement.',
    image: handChuck,
    width: 800,
    height: 450,
  },
  {
    title: 'Table Mounted Veterinary Gag',
    body: 'Unique gag with cheek dilators for oral procedures on tight-gaped Australian mammals.',
    href: '/vgag/',
    image: gag,
    width: 800,
    height: 450,
  },
  {
    title: 'Micro External Skeletal Fixation Joints',
    body: 'Extra small, lightweight joints for bird wing fractures to reduce strain and improve healing.',
    image: fixationJoints,
    width: 800,
    height: 450,
  },
  {
    title: 'Extra Long Hypodermic Needles',
    body: 'Designed for the humane euthanasia of beached whales that cannot be returned to sea.',
    href: '/needles/',
    image: whaleNeedles,
    width: 1608,
    height: 830,
  },
  {
    title: 'High Friction ESF Connecting Rods',
    body: 'Developed to minimize bone malunion by reducing fixation device slippage.',
    image: connectingRod,
    width: 800,
    height: 450,
  },
  {
    title: 'Extra Large Needle & PGA Suture Kits',
    body: 'Extra strong kits for Grey Nurse Shark surgery, featuring large needles and dissolvable sutures.',
    image: sutureKit,
    width: 800,
    height: 450,
  },
  {
    title: 'Custom Made Laryngoscope',
    body: 'Built for tight-gaped Australian mammals.',
    image: laryngoscopeFull,
    width: 800,
    height: 450,
  },
  {
    title: 'Titanium Surgical Hook Retractors',
    body: 'Hand-made, rust-proof retractors for marine animal surgery in high-salt environments.',
    image: hookRetractor,
    width: 800,
    height: 450,
  },
  {
    title: 'Dolphin Dorsal Fin Corer',
    body: 'For biopsies and GPS attachment; includes a drilling guide and sharpening file.',
    image: dolphinCorer,
    width: 800,
    height: 450,
  },
  {
    title: 'Avian Leg Bands',
    body: 'Custom identification bands for avian patients, designed for tracking and monitoring wild bird populations.',
    image: avianLegBands,
    width: 800,
    height: 450,
  },
  {
    title: 'K-Wire Kit & Wire Gauge',
    body: 'Kirschner wire kit for orthopaedic fixation in small animals, including a wire gauge for precise measurement and size selection.',
    image: kWireKit,
    width: 800,
    height: 450,
  },
];

// The catalogue card's cover image. Same contract as a project card image:
// data-lightbox target, alt used as the lightbox caption.
export const catalogue = {
  alt: 'GA Medical Veterinary Catalogue Cover',
  image: catalogueCover,
  width: 1024,
  height: 892,
};
