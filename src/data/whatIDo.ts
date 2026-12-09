// The four #what-i-do cards on /about/, in page order.
// Titles and bodies copied verbatim from the committed src/about.html.

export interface WhatIDoItem {
  n: string;
  title: string;
  body: string;
}

export const whatIDo: WhatIDoItem[] = [
  {
    n: '01',
    title: 'Design & development',
    body: 'Design and manufacture custom medical devices, including adaptation and modification of existing equipment.',
  },
  {
    n: '02',
    title: 'Surgical instruments',
    body: 'Develop animal-specific instruments, including implants, dental devices, and skeletal fixtures.',
  },
  {
    n: '03',
    title: 'Apparatus',
    body: 'Design new apparatus for surgical and dental procedures, transportation, and general healthcare.',
  },
  {
    n: '04',
    title: 'Consumables',
    body: 'Create custom consumables for specific animals, including needles, suture kits, and single-use tools.',
  },
];
