// ImportPhoto.jsx - sélection ou prise de photo du ticket, ou essai avec
// un ticket exemple.
import { useId } from 'react';

import Bouton from '../../../composants/Bouton.jsx';
import { TICKETS_EXEMPLES } from '../../../donnees/tickets-exemples.js';
import './ImportPhoto.css';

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

      <h3>Ou essayer avec un ticket exemple</h3>
      <div className="import-photo__exemples">
        {TICKETS_EXEMPLES.map((exemple) => (
          <div key={exemple.id} className="import-photo__carte-exemple">
            <img
              src={exemple.cheminImage}
              alt={`Aperçu du ticket ${exemple.enseigne}`}
              className="import-photo__miniature"
            />
            <strong>{exemple.enseigne}</strong>
            <span className="texte-discret">{exemple.description}</span>
            <Bouton
              variante="secondaire"
              disabled={disabled}
              onClick={() => onTesterExemple(exemple)}
            >
              Tester ce ticket
            </Bouton>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImportPhoto;
