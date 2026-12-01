// useSuggestionsRepas.js - charge les aliments en stock et associe les
// recettes de référence à l'inventaire de l'utilisateur.
import { useEffect, useState } from 'react';

import { suggererRepas } from '../../../domaine/suggestions-repas.js';
import { RECETTES } from '../../../donnees/recettes.js';
import { listerAlimentsDisponibles } from '../repas.requetes.js';

export function useSuggestionsRepas() {
  const [aliments, setAliments] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    let actif = true;

    async function charger() {
      try {
        const donnees = await listerAlimentsDisponibles();
        if (actif) {
          setAliments(donnees);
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

  const suggestions = suggererRepas(RECETTES, aliments);

  return { suggestions, chargement, erreur };
}
