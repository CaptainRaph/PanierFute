// ImportPhoto.jsx - sélection ou prise de photo du ticket, ou essai avec
// un ticket exemple.
import { useId } from 'react';

import Bouton from '../../../composants/Bouton.jsx';

function ImportPhoto({ onFichier, onTesterExemple, disabled }) {
  const id = useId();

  function gererChoix(evenement) {
    const fichier = evenement.target.files?.[0];
    if (fichier) {
      onFichier(fichier);
      // Permet de re-sélectionner la même image si l'utilisateur réessaie.
      evenement.target.value = '';
    }
  }

  return (
    <div className="carte">
      <h2>Lire depuis une photo</h2>
      <p className="texte-discret">
        La photo est lue directement dans votre navigateur et n'est jamais envoyée sur un serveur.
      </p>
      <div className="champ">
        <label htmlFor={id} className="champ__libelle">
          Photo du ticket de caisse
        </label>
        <input id={id} type="file" accept="image/*" disabled={disabled} onChange={gererChoix} />
      </div>
      <div>
        <Bouton variante="secondaire" disabled={disabled} onClick={onTesterExemple}>
          Tester avec un ticket exemple
        </Bouton>
      </div>
    </div>
  );
}

export default ImportPhoto;
