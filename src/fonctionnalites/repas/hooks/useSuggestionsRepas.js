// useSuggestionsRepas.js - charge les aliments en stock et associe les
// recettes de référence à l'inventaire de l'utilisateur.
import { suggererRepas } from '../../../domaine/suggestions-repas.js';
import { RECETTES } from '../../../donnees/recettes.js';
import { useChargement } from '../../../hooks/useChargement.js';
import { listerAlimentsDisponibles } from '../repas.requetes.js';

export function useSuggestionsRepas() {
  const { donnees: aliments, chargement, erreur } = useChargement(listerAlimentsDisponibles, []);
  const suggestions = suggererRepas(RECETTES, aliments);
  return { suggestions, chargement, erreur };
}
