// Single source for the values the shell repeats on every page.
// Every string here was copied verbatim from the committed src/*.html files.
// Do not normalise: the site publishes these exactly as written.

export const site = {
  name: 'GA Medical Veterinary',
  legalName: 'GA Medical Pty Ltd',
  abn: '51 026 319 033',
  url: 'https://gamedical.com.au',
  urlWithSlash: 'https://gamedical.com.au/',
  locale: 'en_AU',
  lang: 'en-AU',
  copyrightStartYear: 2024,
} as const;

export const contact = {
  email: 'info@gamedical.com.au',
  phoneAu: {
    label: 'Australia',
    display: '+61 (0) 421 238 399',
    href: 'tel:+61421238399',
  },
  phoneInternational: {
    label: 'International',
    display: '+370 695 44 701',
    href: 'tel:+37069544701',
  },
  postal: {
    lines: ['P.O. Box 243', 'Balwyn North, 3104', 'Victoria, Australia'],
    note: '(not for parcel delivery)',
  },
} as const;

export const links = {
  donate: 'https://www.paypal.com/donate/?hosted_button_id=N9DG984GYBSJE',
  instagram: 'https://www.instagram.com/ga_veterinary/',
  facebook: 'https://www.facebook.com/gamedicalveterinary/',
  linkedin: 'https://au.linkedin.com/in/giriusantanaitis',
  designer: 'https://tomas.gorjux.net',
  sunBearCaseStudy: 'https://orangutanfoundation.org.au/operation-sun-bear-borneo/',
} as const;

export const beholdId = 'bpAkzjfww0B7SFakeeEc';

// Sponsors, in the order they appear in the #sponsors grid on the home page.
export const sponsors = [
  {
    href: 'https://creative.vic.gov.au/',
    label: 'Creative Victoria',
    alt: 'Creative Victoria Logo',
    img: 'creative-victoria.jpg',
    width: 500,
    height: 175,
  },
  {
    href: 'https://gravurem.de/en/',
    label: 'Gravurem Heidenpeter',
    alt: 'Gravurem Heidenpeter Logo',
    img: 'gravurem.png',
    width: 150,
    height: 123,
  },
  {
    href: 'https://www.bankaust.com.au/',
    label: 'Bank Australia',
    alt: 'Bank Australia Logo',
    img: 'bank-australia.png',
    width: 150,
    height: 51,
  },
  {
    href: 'https://www.komatsuseiki.co.jp/english/',
    label: 'Komatsu Seiki Kosakusho',
    alt: 'Komatsu Seiki Kosakusho Logo',
    img: 'komatsu-seiki.png',
    width: 230,
    height: 44,
    invert: true,
  },
] as const;

// Press coverage, in page order from about.html #news.
export const press = [
  {
    href: 'https://www.australiangeographic.com.au/topics/wildlife/2021/12/wombat-dental-gags-and-monster-whale-needles-meet-the-designer-developing-life-saving-tools-for-our-wildlife/',
    publisher: 'Australian Geographic',
  },
  {
    href: 'https://www.vetpracticemag.com.au/girius-antanaitis-likes-tooling-around/',
    publisher: 'Vet Practice Magazine',
  },
  {
    href: 'https://orangutanfoundation.org.au/operation-sun-bear-borneo/',
    publisher: 'Orangutan Foundation',
  },
  {
    href: 'https://www.lrt.lt/naujienos/laisvalaikis/13/1109158/lokiukes-gyvybe-isgelbejes-girius-antanaitis-kaunieciams-papasakos-apie-tai-kaip-gydo-banginius-ir-vombatus',
    publisher: 'LRT',
  },
  {
    href: 'https://www.vda.lt/lt/dizaino-inovaciju-centras/naujienos/naujienos/po-itin-sekmingos-diagnoze-dizaino-veterinarija-premjeros-paskaitos-pakartojimas-kaune',
    publisher: 'Vilnius Academy of Arts (VDA)',
  },
  {
    href: 'https://www.15min.lt/gyvenimas/naujiena/pokalbiai/australijos-lietuvio-israsti-medicininiai-instrumentai-gelbsti-gyvunus-sukure-ir-adata-banginiui-1040-1108520#_',
    publisher: '15min',
  },
] as const;

// Google Fonts query used by every page except privacy.html (see the port
// inventory §0.5). Kept here so a page can override it when it is ported.
export const fontHref =
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Source+Serif+4:opsz,wght@8..60,400..600&display=swap';

// Content-Security-Policy, identical on all six existing pages.
// netlify.toml deliberately does not send a CSP header; it would break Behold.
export const csp =
  "default-src 'self'; style-src 'self' 'unsafe-inline' fonts.googleapis.com; font-src fonts.gstatic.com; script-src 'self' 'unsafe-inline' https://*.behold.so; connect-src 'self' https://*.behold.so; img-src 'self' data: https:; media-src https:; frame-src https://*.behold.so; worker-src https://*.behold.so; form-action 'self';";

// The <main> wrapper classes shared by every page.
export const mainClasses = 'max-w-6xl mx-auto px-6 md:px-10 pt-24 md:pt-32 pb-32 md:pb-48';
