// useTicket.js - charge un ticket et ses articles, et permet de le supprimer.
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import { CHEMINS } from '../../../constantes/chemins.js';
import { lireTicket, supprimerTicket } from '../tickets.requetes.js';

// Les identifiants des tickets sont des entiers : une adresse comme
// /tickets/abc ne peut correspondre à aucun ticket, inutile d'interroger la base.
const FORMAT_ID_TICKET = /^\d+$/;

// idTicket : identifiant lu dans l'adresse de la page (du texte).
export function useTicket(idTicket) {
  const naviguer = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [suppressionEnCours, setSuppressionEnCours] = useState(false);

  useEffect(() => {
    let actif = true;

    async function charger() {
      try {
        const donnees = FORMAT_ID_TICKET.test(idTicket) ? await lireTicket(idTicket) : null;
        if (actif) {
          setTicket(donnees);
        }
      } catch (err) {
        if (actif) {
          setErreur(err.message);
        }
      } finally {
        if (actif) {
          setChargement(false);
        }
      }
    }

    charger();
    return () => {
      actif = false;
    };
  }, [idTicket]);

  async function supprimer() {
    setErreur('');
    setSuppressionEnCours(true);
    try {
      await supprimerTicket(ticket.id);
      naviguer(CHEMINS.TICKETS);
    } catch (err) {
      setErreur(err.message);
      setSuppressionEnCours(false);
    }
  }

  // Chargement terminé sans erreur mais sans ticket : l'adresse ne correspond
  // à aucun ticket de l'utilisateur.
  const estIntrouvable = !chargement && !erreur && ticket === null;

  return { ticket, chargement, erreur, estIntrouvable, supprimer, suppressionEnCours };
}
