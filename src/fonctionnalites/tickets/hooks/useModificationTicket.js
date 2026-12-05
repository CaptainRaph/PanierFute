// useModificationTicket.js - charge un ticket enregistré au format du
// formulaire, puis enregistre ses modifications et rouvre sa page de détail.
import { useNavigate } from 'react-router';

import { construireCheminDetailTicket } from '../../../constantes/chemins.js';
import { convertirTicketEnregistre } from '../../../domaine/formulaire-ticket.js';
import { modifierTicket } from '../tickets.requetes.js';
import { useTicket } from './useTicket.js';

// idTicket : identifiant lu dans l'adresse de la page (du texte).
export function useModificationTicket(idTicket) {
  const naviguer = useNavigate();
  const { ticket, chargement, erreur, estIntrouvable } = useTicket(idTicket);

  // Une erreur n'est pas attrapée ici : elle remonte jusqu'à RevisionTicket,
  // qui l'affiche dans le formulaire et réactive le bouton.
  async function enregistrer(modifications) {
    await modifierTicket(ticket.id, modifications);
    naviguer(construireCheminDetailTicket(ticket.id));
  }

  return {
    ticketInitial: ticket ? convertirTicketEnregistre(ticket) : null,
    chargement,
    erreur,
    estIntrouvable,
    enregistrer,
  };
}
