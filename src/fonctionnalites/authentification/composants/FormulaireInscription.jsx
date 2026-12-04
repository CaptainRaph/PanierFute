// FormulaireInscription.jsx - formulaire de création de compte.
import { useState } from 'react';

import Bouton from '../../../composants/Bouton.jsx';
import Champ from '../../../composants/Champ.jsx';
import MessageErreur from '../../../composants/MessageErreur.jsx';
import { LONGUEUR_MAX_PRENOM, LONGUEUR_MIN_MOT_DE_PASSE } from '../../../domaine/validation.js';
import { useInscription } from '../hooks/useInscription.js';

function FormulaireInscription() {
  const [prenom, setPrenom] = useState('');
  const [courriel, setCourriel] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const { sInscrire, enCours, erreurs, attendConfirmation } = useInscription();

  function gererEnvoi(evenement) {
    evenement.preventDefault();
    sInscrire({ prenom, courriel, motDePasse });
  }

  if (attendConfirmation) {
    return (
      <p className="message-succes">
        Compte créé ! Veuillez cliquer sur le lien reçu par courriel, puis vous connecter.
      </p>
    );
  }

  return (
    <form className="formulaire" onSubmit={gererEnvoi}>
      <Champ
        libelle="Prénom"
        autoComplete="given-name"
        required
        maxLength={LONGUEUR_MAX_PRENOM}
        value={prenom}
        onChange={(evenement) => setPrenom(evenement.target.value)}
      />
      <Champ
        libelle="Courriel"
        type="email"
        autoComplete="email"
        required
        value={courriel}
        onChange={(evenement) => setCourriel(evenement.target.value)}
      />
      <Champ
        libelle={`Mot de passe (${LONGUEUR_MIN_MOT_DE_PASSE} caractères minimum)`}
        type="password"
        autoComplete="new-password"
        required
        value={motDePasse}
        onChange={(evenement) => setMotDePasse(evenement.target.value)}
      />
      <MessageErreur message={erreurs} />
      <Bouton type="submit" disabled={enCours}>
        {enCours ? 'Création…' : 'Créer mon compte'}
      </Bouton>
    </form>
  );
}

export default FormulaireInscription;
