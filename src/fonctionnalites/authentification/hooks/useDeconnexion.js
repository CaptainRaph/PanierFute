// useDeconnexion.js - déconnecte l'utilisateur courant et signale une
// éventuelle erreur.
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { CHEMINS } from '../../../constantes/chemins.js';
import { deconnecter } from '../authentification.requetes.js';

export function useDeconnexion() {
  const naviguer = useNavigate();
  const [erreur, setErreur] = useState('');
  const [enCours, setEnCours] = useState(false);

  async function seDeconnecter() {
    setErreur('');
    setEnCours(true);
    try {
      await deconnecter();
      naviguer(CHEMINS.CONNEXION);
    } catch (err) {
      setErreur(err.message);
      setEnCours(false);
    }
  }

  return { seDeconnecter, enCours, erreur };
}
