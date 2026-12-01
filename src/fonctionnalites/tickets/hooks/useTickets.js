// useTickets.js - charge l'historique des tickets.
import { useEffect, useState } from 'react';

import { listerTickets } from '../tickets.requetes.js';

export function useTickets() {
  const [tickets, setTickets] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    let actif = true;

    async function charger() {
      try {
        const donnees = await listerTickets();
        if (actif) {
          setTickets(donnees);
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
  }, []);

  return { tickets, chargement, erreur };
}
