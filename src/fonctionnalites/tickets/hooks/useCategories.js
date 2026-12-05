// useCategories.js - charge la liste des catégories depuis Supabase.
import { useChargement } from '../../../hooks/useChargement.js';
import { listerCategories } from '../categories.requetes.js';

export function useCategories() {
  const { donnees: categories, chargement, erreur } = useChargement(listerCategories, []);
  return { categories, chargement, erreur };
}
