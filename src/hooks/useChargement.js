// useChargement.js - charge une donnée distante et expose les trois états
// d'affichage (chargement, erreur, données). Partagé par les hooks de toutes
// les fonctionnalités, qui n'ont plus qu'à fournir la requête à lancer.
import { useEffect, useState } from 'react';

// charger : fonction sans paramètre qui renvoie une promesse (une requête).
// Elle doit être stable d'un affichage à l'autre : une fonction de
// *.requetes.js, ou une fonction entourée de useCallback quand elle dépend
// d'une valeur (identifiant, période). Le chargement recommence quand elle
// change.
// valeurInitiale : valeur des données avant la fin du chargement.
// setDonnees permet au hook appelant de mettre la liste à jour localement
// après un ajout ou une suppression, sans tout recharger.
export function useChargement(charger, valeurInitiale) {
  const [donnees, setDonnees] = useState(valeurInitiale);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    // Passe à false quand le composant disparaît ou que la requête change :
    // la réponse d'une requête devenue inutile est alors ignorée, au lieu
    // d'écraser une donnée plus récente.
    let actif = true;

    async function lancer() {
      try {
        const resultat = await charger();
        if (actif) {
          setDonnees(resultat);
          setErreur('');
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

    lancer();
    return () => {
      actif = false;
    };
  }, [charger]);

  return { donnees, setDonnees, chargement, erreur };
}
