// FormulaireConnexion.jsx - formulaire de connexion (courriel et
// mot de passe).
import { useState } from 'react';

import Bouton from '../../../composants/Bouton.jsx';
import Champ from '../../../composants/Champ.jsx';
import MessageErreur from '../../../composants/MessageErreur.jsx';
import { useConnexion } from '../hooks/useConnexion.js';

function FormulaireConnexion() {
  const [courriel, setCourriel] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const { seConnecter, enCours, erreur } = useConnexion();

  function gererEnvoi(evenement) {
    evenement.preventDefault();
    seConnecter(courriel, motDePasse);
  }

  return (
    <form className="formulaire" onSubmit={gererEnvoi}>
      <Champ
        libelle="Courriel"
        type="email"
        autoComplete="email"
        required
        value={courriel}
        onChange={(evenement) => setCourriel(evenement.target.value)}
      />
      <Champ
        libelle="Mot de passe"
        type="password"
        autoComplete="current-password"
        required
        value={motDePasse}
        onChange={(evenement) => setMotDePasse(evenement.target.value)}
      />
      <MessageErreur message={erreur} />
      <Bouton type="submit" disabled={enCours}>
        {enCours ? 'Connexion…' : 'Se connecter'}
      </Bouton>
    </form>
  );
}

export default FormulaireConnexion;
