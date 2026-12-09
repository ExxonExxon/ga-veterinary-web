// The six #news press cards on /about/, in page order.
// Publishers, links, alt text, blurbs and intrinsic image sizes were copied
// verbatim from the committed src/about.html. `img` is the asset filename;
// pages map it to a bundled URL so the images stay in the build.
//
// Note: src/data/site.ts also carries a reduced `press` list (href+publisher
// only) used as a single source for link values. This module is the fuller
// record the about page renders. If the two ever disagree, about.html is the
// authority and both should be corrected together.

export interface PressItem {
  href: string;
  publisher: string;
  alt: string;
  img: string;
  body: string;
  width: number;
  height: number;
}

export const pressItems: PressItem[] = [
  {
    href: 'https://www.australiangeographic.com.au/topics/wildlife/2021/12/wombat-dental-gags-and-monster-whale-needles-meet-the-designer-developing-life-saving-tools-for-our-wildlife/',
    publisher: 'Australian Geographic',
    alt: 'Australian Geographic Article',
    img: 'news1.jpg',
    body: 'Australian Geographic profiles the designer behind wombat dental gags and whale needles, and the one-off tools he builds for wildlife.',
    width: 900,
    height: 600,
  },
  {
    href: 'https://www.vetpracticemag.com.au/girius-antanaitis-likes-tooling-around/',
    publisher: 'Vet Practice Magazine',
    alt: 'Vet Practice Magazine Article',
    img: 'news2.webp',
    body: 'A profile on how industrial design solves the practical problem of operating on animals with unusual anatomy.',
    width: 600,
    height: 900,
  },
  {
    href: 'https://orangutanfoundation.org.au/operation-sun-bear-borneo/',
    publisher: 'Orangutan Foundation',
    alt: 'Operation Sun Bear Borneo',
    img: 'news3.jpg',
    body: 'A world-first surgical mission featuring a custom pelvic implant to relieve the daily pain of a rescued sun bear.',
    width: 640,
    height: 459,
  },
  {
    href: 'https://www.lrt.lt/naujienos/laisvalaikis/13/1109158/lokiukes-gyvybe-isgelbejes-girius-antanaitis-kaunieciams-papasakos-apie-tai-kaip-gydo-banginius-ir-vombatus',
    publisher: 'LRT',
    alt: 'LRT News Article',
    img: 'news4.webp',
    body: 'Life-saving surgical instruments for wildlife, including specialized implants for rescued animals (Lithuanian).',
    width: 1113,
    height: 836,
  },
  {
    href: 'https://www.vda.lt/lt/dizaino-inovaciju-centras/naujienos/naujienos/po-itin-sekmingos-diagnoze-dizaino-veterinarija-premjeros-paskaitos-pakartojimas-kaune',
    publisher: 'Vilnius Academy of Arts',
    alt: 'VDA News Article',
    img: 'news5.webp',
    body: 'A lecture on industrial design and wildlife veterinary medicine (Lithuanian).',
    width: 4000,
    height: 2685,
  },
  {
    href: 'https://www.15min.lt/gyvenimas/naujiena/pokalbiai/australijos-lietuvio-israsti-medicininiai-instrumentai-gelbsti-gyvunus-sukure-ir-adata-banginiui-1040-1108520#_',
    publisher: '15min',
    alt: '15min News Article',
    img: 'news6.webp',
    body: 'An interview (Lithuanian) about the instruments Girius invented so wild animals can be treated humanely.',
    width: 1620,
    height: 1080,
  },
];
