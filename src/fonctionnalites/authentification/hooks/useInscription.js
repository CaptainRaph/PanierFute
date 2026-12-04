// useInscription.js - vérifie puis crée un compte, ouvre le tableau de bord, et
// signale une éventuelle erreur.
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { CHEMINS } from '../../../constantes/chemins.js';
import { validerInscription } from '../../../domaine/validation.js';
import { inscrire } from '../authentification.requetes.js';

export function useInscription() {
  const naviguer = useNavigate();
  const [erreurs, setErreurs] = useState([]);
  const [enCours, setEnCours] = useState(false);
  // Vrai si le compte est créé mais attend la confirmation par courriel.
  const [attendConfirmation, setAttendConfirmation] = useState(false);

  async function sInscrire({ prenom, courriel, motDePasse }) {
    const listeErreurs = validerInscription({ prenom, motDePasse });
    if (listeErreurs.length > 0) {
      setErreurs(listeErreurs);
      return;
    }

    setErreurs([]);
    setEnCours(true);
    try {
      const resultat = await inscrire(prenom.trim(), courriel, motDePasse);
      // La confirmation par courriel est désactivée dans Supabase : une session
      // est ouverte dès l'inscription. Si elle était réactivée, aucune session
      // n'existerait avant le clic sur le lien reçu ; on l'indique alors à
      // l'utilisateur pour que l'inscription ne paraisse pas bloquée.
      if (resultat.session) {
        naviguer(CHEMINS.TABLEAU_DE_BORD);
      } else {
        setAttendConfirmation(true);
        setEnCours(false);
      }
    } catch (err) {
      setErreurs([err.message]);
      setEnCours(false);
    }
  }

  return { sInscrire, enCours, erreurs, attendConfirmation };
}
