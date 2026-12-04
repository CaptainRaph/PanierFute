// ListeInventaire.jsx - liste des aliments en stock.
import LigneAliment from './LigneAliment.jsx';

function ListeInventaire({ aliments, onModifierQuantite, onSupprimer }) {
  if (aliments.length === 0) {
    return (
      <p className="texte-discret">
        Votre inventaire est vide. Veuillez enregistrer un ticket ou ajouter un aliment ci-dessus.
      </p>
    );
  }

  return (
    <ul className="liste-simple">
      {aliments.map((aliment) => (
        <li key={aliment.id}>
          <LigneAliment
            aliment={aliment}
            onModifierQuantite={onModifierQuantite}
            onSupprimer={onSupprimer}
          />
        </li>
      ))}
    </ul>
  );
}

export default ListeInventaire;
