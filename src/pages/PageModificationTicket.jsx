// PageModificationTicket.jsx - page de modification d'un ticket enregistré :
// le formulaire de révision, prérempli avec le ticket.
import { Link, useParams } from 'react-router';

import Chargement from '../composants/Chargement.jsx';
import MessageErreur from '../composants/MessageErreur.jsx';
import { construireCheminDetailTicket } from '../constantes/chemins.js';
import RevisionTicket from '../fonctionnalites/tickets/composants/RevisionTicket.jsx';
import { useCategories } from '../fonctionnalites/tickets/hooks/useCategories.js';
import { useModificationTicket } from '../fonctionnalites/tickets/hooks/useModificationTicket.js';

function PageModificationTicket() {
  const { id } = useParams();
  const { ticketInitial, chargement, erreur, estIntrouvable, enregistrer } =
    useModificationTicket(id);
  const {
    categories,
    chargement: chargementCategories,
    erreur: erreurCategories,
  } = useCategories();

  // Le formulaire lit ses valeurs de départ une seule fois : il n'est affiché
  // qu'une fois le ticket et les catégories chargés.
  const estPret = ticketInitial !== null && categories.length > 0;

  return (
    <div className="page">
      <div className="entete-page">
        <h1>Modifier le ticket</h1>
        <Link to={construireCheminDetailTicket(id)} className="bouton bouton--secondaire">
          Annuler
        </Link>
      </div>

      {(chargement || chargementCategories) && <Chargement />}
      <MessageErreur message={erreur} />
      <MessageErreur message={erreurCategories} />
      {estIntrouvable && <p className="texte-discret">Ce ticket n'existe pas ou a été supprimé.</p>}

      {estPret && (
        <RevisionTicket
          ticketInitial={ticketInitial}
          categories={categories}
          onEnregistrer={enregistrer}
        />
      )}
    </div>
  );
}

export default PageModificationTicket;
