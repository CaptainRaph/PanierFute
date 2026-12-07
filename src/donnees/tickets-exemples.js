// tickets-exemples.js - tickets de caisse d'exemple placés dans public/ pour
// tester la lecture OCR sans avoir de ticket sous la main.

const DOSSIER_EXEMPLES = `${import.meta.env.BASE_URL}tickets-exemples`;

export const TICKETS_EXEMPLES = [
  {
    id: 'maxi',
    enseigne: 'Maxi',
    description: '8 articles - 40,38 $',
    cheminImage: `${DOSSIER_EXEMPLES}/maxi.png`,
  },
  {
    id: 'iga',
    enseigne: 'IGA',
    description: '7 articles - 24,42 $',
    cheminImage: `${DOSSIER_EXEMPLES}/iga.png`,
  },
  {
    id: 'walmart',
    enseigne: 'Walmart',
    description: '8 articles - 48,33 $',
    cheminImage: `${DOSSIER_EXEMPLES}/walmart.png`,
  },
];
