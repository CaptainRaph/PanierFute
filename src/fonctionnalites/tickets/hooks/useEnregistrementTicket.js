// useEnregistrementTicket.js - enregistre un ticket validé puis ouvre sa page
// de détail.
import { useNavigate } from 'react-router';

import { construireCheminDetailTicket } from '../../../constantes/chemins.js';
import { enregistrerTicket } from '../tickets.requetes.js';

export function useEnregistrementTicket() {
  const naviguer = useNavigate();

  // Une erreur n'est pas attrapée ici : elle remonte jusqu'à RevisionTicket,
  // qui l'affiche dans le formulaire et réactive le bouton.
  async function enregistrer(ticket) {
    const idTicket = await enregistrerTicket(ticket);
    naviguer(construireCheminDetailTicket(idTicket));
  }

  return { enregistrer };
}
