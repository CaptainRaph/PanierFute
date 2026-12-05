// useBilan.js - charge les tickets de la période choisie (semaine ou mois)
// et calcule les totaux.
import { useCallback } from 'react';

import {
  bornesPeriode,
  totauxParCategorie,
  totauxParJour,
  totalDesTickets,
} from '../../../domaine/calcul-bilans.js';
import { useChargement } from '../../../hooks/useChargement.js';
import { dateDuJour } from '../../../utilitaires/format-date.js';
import { listerTicketsPeriode } from '../depenses.requetes.js';

export function useBilan(periode) {
  const { debut, fin } = bornesPeriode(periode, dateDuJour());

  // Nouvelle fonction (donc nouvelle requête) seulement quand les bornes
  // changent, c'est-à-dire quand l'utilisateur choisit une autre période.
  const charger = useCallback(() => listerTicketsPeriode(debut, fin), [debut, fin]);
  const { donnees: tickets, chargement, erreur } = useChargement(charger, []);

  return {
    debut,
    fin,
    totalCents: totalDesTickets(tickets),
    parCategorie: totauxParCategorie(tickets),
    parJour: totauxParJour(tickets, debut, fin),
    nombreTickets: tickets.length,
    chargement,
    erreur,
  };
}
