// ListeSuggestions.jsx - liste des recettes suggérées.
import { Link } from 'react-router';

import { CHEMINS } from '../../../constantes/chemins.js';
import CarteRecette from './CarteRecette.jsx';

function ListeSuggestions({ suggestions }) {
  if (suggestions.length === 0) {
    return (
      <p className="texte-discret">
        Aucune recette ne correspond encore à votre inventaire. Veuillez ajouter des aliments dans{' '}
        <Link to={CHEMINS.INVENTAIRE}>votre inventaire</Link> ou enregistrer un ticket.
      </p>
    );
  }

  return (
    <ul className="liste-simple">
      {suggestions.map((recette) => (
        <li key={recette.id}>
          <CarteRecette recette={recette} />
        </li>
      ))}
    </ul>
  );
}

export default ListeSuggestions;
