// pages-a-la-demande.js - pages lourdes chargées à la demande avec lazy() :
// leur code (Chart.js pour le tableau de bord, Tesseract.js pour le nouveau
// ticket) n'est téléchargé qu'à la première visite de la page, et pas dès la
// page de connexion. L'attente est affichée par le <Suspense> de MiseEnPage.
// Fichier séparé de routes.jsx : un fichier qui définit des composants ne doit
// exporter que des composants, sinon le rechargement à chaud de Vite ne
// fonctionne plus (règle react-refresh/only-export-components).
import { lazy } from 'react';

export const PageTableauDeBord = lazy(() => import('./PageTableauDeBord.jsx'));
export const PageNouveauTicket = lazy(() => import('./PageNouveauTicket.jsx'));
