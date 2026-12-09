// The six #services cards on the home page, in page order.
// Copy is verbatim from the committed src/index.html.

export interface Service {
  n: string;
  title: string;
  body: string;
}

export const services: Service[] = [
  {
    n: '01',
    title: 'Instruments for a specific animal',
    body: 'Made for the individual needs of a particular animal or procedure. No two animals are alike, so no two instruments are either.',
  },
  {
    n: '02',
    title: 'Orthopaedic implants & fixation',
    body: 'Designed and manufactured for the smallest birds and other animals that need unique fixation devices.',
  },
  {
    n: '03',
    title: 'Custom laryngoscopes',
    body: 'Built to tube patients with all kinds of gapes.',
  },
  {
    n: '04',
    title: 'Consumable kits & instruments',
    body: 'I manufacture single-use devices for specific animals, like sterile suture kits made to order.',
  },
  {
    n: '05',
    title: 'On-the-ground support for vets',
    body: 'I sit in on procedures, assist where I can, and develop new instruments and apparatus on the spot.',
  },
  {
    n: '06',
    title: 'Sharks to hairy-nosed wombats',
    body: 'Specialised instruments for avian, marine mammal, fish and wildlife patients worldwide.',
  },
];
