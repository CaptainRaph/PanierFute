// useTicket.js - charge un ticket et ses articles, et permet de le supprimer.
import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router';

import { CHEMINS } from '../../../constantes/chemins.js';
import { useChargement } from '../../../hooks/useChargement.js';
import { lireTicket, supprimerTicket } from '../tickets.requetes.js';

// Les identifiants des tickets sont des entiers : une adresse comme
// /tickets/abc ne peut correspondre à aucun ticket, inutile d'interroger la base.
const FORMAT_ID_TICKET = /^\d+$/;

// idTicket : identifiant lu dans l'adresse de la page (du texte).
export function useTicket(idTicket) {
  const naviguer = useNavigate();
  const [erreurSuppression, setErreurSuppression] = useState('');
  const [suppressionEnCours, setSuppressionEnCours] = useState(false);

  // useCallback garde la même fonction tant que idTicket ne change pas :
  // useChargement ne relance donc la requête que pour un autre ticket.
  const charger = useCallback(
    async () => (FORMAT_ID_TICKET.test(idTicket) ? lireTicket(idTicket) : null),
    [idTicket],
  );
  const { donnees: ticket, chargement, erreur } = useChargement(charger, null);

  async function supprimer() {
    setErreurSuppression('');
    setSuppressionEnCours(true);
    try {
      await supprimerTicket(ticket.id);
      naviguer(CHEMINS.TICKETS);
    } catch (err) {
      setErreurSuppression(err.message);
      setSuppressionEnCours(false);
    }
  }

  // Chargement terminé sans erreur mais sans ticket : l'adresse ne correspond
  // à aucun ticket de l'utilisateur.
  const estIntrouvable = !chargement && !erreur && ticket === null;

  return {
    ticket,
    chargement,
    erreur: erreur || erreurSuppression,
    estIntrouvable,
    supprimer,
    suppressionEnCours,
  };
}
