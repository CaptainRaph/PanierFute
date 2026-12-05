// useInventaire.js - charge les aliments de la cuisine et fournit les
// actions d'ajout, de modification et de suppression.
import { useState } from 'react';

import { useChargement } from '../../../hooks/useChargement.js';
import {
  ajouterAliment,
  listerInventaire,
  modifierQuantiteAliment,
  supprimerAliment,
} from '../inventaire.requetes.js';

export function useInventaire() {
  const {
    donnees: aliments,
    setDonnees: setAliments,
    chargement,
    erreur,
  } = useChargement(listerInventaire, []);
  const [erreurAction, setErreurAction] = useState('');

  // Laisse remonter l'erreur pour que FormulaireAliment l'affiche dans le
  // formulaire sans vider les champs saisis.
  async function ajouter(nouvelAliment) {
    setErreurAction('');
    const cree = await ajouterAliment(nouvelAliment);
    setAliments((liste) => [...liste, cree].sort((a, b) => a.nom.localeCompare(b.nom, 'fr')));
  }

  async function modifierQuantite(idAliment, quantite) {
    setErreurAction('');
    try {
      const misAJour = await modifierQuantiteAliment(idAliment, quantite);
      setAliments((liste) =>
        liste.map((aliment) => (aliment.id === idAliment ? misAJour : aliment)),
      );
    } catch (err) {
      setErreurAction(err.message);
    }
  }

  async function supprimer(idAliment) {
    setErreurAction('');
    try {
      await supprimerAliment(idAliment);
      setAliments((liste) => liste.filter((aliment) => aliment.id !== idAliment));
    } catch (err) {
      setErreurAction(err.message);
    }
  }

  return { aliments, chargement, erreur, erreurAction, ajouter, modifierQuantite, supprimer };
}
