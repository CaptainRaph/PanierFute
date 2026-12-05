// useTickets.js - charge l'historique des tickets.
import { useChargement } from '../../../hooks/useChargement.js';
import { listerTickets } from '../tickets.requetes.js';

export function useTickets() {
  const { donnees: tickets, chargement, erreur } = useChargement(listerTickets, []);
  return { tickets, chargement, erreur };
}
