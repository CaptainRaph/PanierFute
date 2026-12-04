// PageInventaire.jsx - page de l'inventaire de la cuisine.
import Chargement from '../composants/Chargement.jsx';
import MessageErreur from '../composants/MessageErreur.jsx';
import FormulaireAliment from '../fonctionnalites/inventaire/composants/FormulaireAliment.jsx';
import ListeInventaire from '../fonctionnalites/inventaire/composants/ListeInventaire.jsx';
import { useInventaire } from '../fonctionnalites/inventaire/hooks/useInventaire.js';

function PageInventaire() {
  const { aliments, chargement, erreur, erreurAction, ajouter, modifierQuantite, supprimer } =
    useInventaire();

  return (
    <div className="page">
      <h1>Mon inventaire</h1>

      <FormulaireAliment onAjouter={ajouter} />

      {chargement && <Chargement />}
      <MessageErreur message={erreur || erreurAction} />

      {!chargement && !erreur && (
        <ListeInventaire
          aliments={aliments}
          onModifierQuantite={modifierQuantite}
          onSupprimer={supprimer}
        />
      )}
    </div>
  );
}

export default PageInventaire;
