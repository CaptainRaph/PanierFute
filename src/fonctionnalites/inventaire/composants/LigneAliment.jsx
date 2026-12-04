// LigneAliment.jsx - ligne d'un aliment (quantité modifiable,
// suppression avec confirmation).
import { useState } from 'react';

import Bouton from '../../../composants/Bouton.jsx';
import './LigneAliment.css';

// Arrondit à 3 décimales (précision de la colonne en base) pour éviter les
// erreurs d'arrondi de JavaScript comme 0,5 - 0,1 = 0,40000000000000002.
function arrondirQuantite(valeur) {
  return Math.round(valeur * 1000) / 1000;
}

function LigneAliment({ aliment, onModifierQuantite, onSupprimer }) {
  const [confirmation, setConfirmation] = useState(false);

  // Pas de 1 pour une quantité entière (2 œufs), 0,1 pour une quantité
  // décimale (0,5 kg). Le bouton « - » ne supprime jamais l'aliment.
  const pas = Number.isInteger(aliment.quantite) ? 1 : 0.1;
  const quantiteDiminuee = arrondirQuantite(aliment.quantite - pas);
  const quantiteAugmentee = arrondirQuantite(aliment.quantite + pas);

  return (
    <div className="carte ligne-aliment">
      <div>
        <strong>{aliment.nom}</strong>
        <p className="texte-discret">Quantité : {aliment.quantite}</p>
      </div>
      <div className="groupe-boutons">
        <Bouton
          variante="secondaire"
          aria-label={`Diminuer la quantité de ${aliment.nom}`}
          disabled={quantiteDiminuee <= 0}
          onClick={() => onModifierQuantite(aliment.id, quantiteDiminuee)}
        >
          -
        </Bouton>
        <Bouton
          variante="secondaire"
          aria-label={`Augmenter la quantité de ${aliment.nom}`}
          onClick={() => onModifierQuantite(aliment.id, quantiteAugmentee)}
        >
          +
        </Bouton>
        {!confirmation ? (
          <Bouton variante="danger" onClick={() => setConfirmation(true)}>
            Retirer
          </Bouton>
        ) : (
          <>
            <Bouton variante="danger" onClick={() => onSupprimer(aliment.id)}>
              Confirmer
            </Bouton>
            <Bouton variante="secondaire" onClick={() => setConfirmation(false)}>
              Annuler
            </Bouton>
          </>
        )}
      </div>
    </div>
  );
}

export default LigneAliment;
