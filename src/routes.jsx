// routes.jsx - table des routes : associe chaque URL à sa page et réserve
// les pages privées aux utilisateurs connectés (RouteProtegee).
import { createBrowserRouter } from 'react-router';

import { CHEMINS } from './constantes/chemins.js';
import PageConnexion from './pages/PageConnexion.jsx';
import { PageNouveauTicket, PageTableauDeBord } from './pages/pages-a-la-demande.js';
import PageInscription from './pages/PageInscription.jsx';
import PageTickets from './pages/PageTickets.jsx';
import PageDetailTicket from './pages/PageDetailTicket.jsx';
import PageModificationTicket from './pages/PageModificationTicket.jsx';
import PageInventaire from './pages/PageInventaire.jsx';
import PageRepas from './pages/PageRepas.jsx';
import PageProfil from './pages/PageProfil.jsx';
import PageIntrouvable from './pages/PageIntrouvable.jsx';
import MiseEnPage from './composants/MiseEnPage.jsx';
import RouteProtegee from './fonctionnalites/authentification/composants/RouteProtegee.jsx';

const routes = [
  { path: CHEMINS.CONNEXION, element: <PageConnexion /> },
  { path: CHEMINS.INSCRIPTION, element: <PageInscription /> },
  {
    // Toutes les pages ci-dessous demandent d'être connecté.
    element: (
      <RouteProtegee>
        <MiseEnPage />
      </RouteProtegee>
    ),
    children: [
      { path: CHEMINS.TABLEAU_DE_BORD, element: <PageTableauDeBord /> },
      { path: CHEMINS.TICKETS, element: <PageTickets /> },
      { path: CHEMINS.NOUVEAU_TICKET, element: <PageNouveauTicket /> },
      { path: CHEMINS.DETAIL_TICKET, element: <PageDetailTicket /> },
      { path: CHEMINS.MODIFICATION_TICKET, element: <PageModificationTicket /> },
      { path: CHEMINS.INVENTAIRE, element: <PageInventaire /> },
      { path: CHEMINS.REPAS, element: <PageRepas /> },
      { path: CHEMINS.PROFIL, element: <PageProfil /> },
    ],
  },
  { path: '*', element: <PageIntrouvable /> },
];

export const routeur = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL,
});
