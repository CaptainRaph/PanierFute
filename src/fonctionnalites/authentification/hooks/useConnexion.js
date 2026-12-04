// useConnexion.js - connecte l'utilisateur puis ouvre le tableau de bord, et
// signale une éventuelle erreur.
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { CHEMINS } from '../../../constantes/chemins.js';
import { connecter } from '../authentification.requetes.js';

export function useConnexion() {
  const naviguer = useNavigate();
  const [erreur, setErreur] = useState('');
  const [enCours, setEnCours] = useState(false);

  async function seConnecter(courriel, motDePasse) {
    setErreur('');
    setEnCours(true);
    try {
      await connecter(courriel, motDePasse);
      naviguer(CHEMINS.TABLEAU_DE_BORD);
    } catch (err) {
      setErreur(err.message);
      setEnCours(false);
    }
  }

  return { seConnecter, enCours, erreur };
}
