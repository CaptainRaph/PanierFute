// PageDetailTicket.jsx - page de consultation et de suppression d'un
// ticket enregistré.
import { Link, useParams } from 'react-router';

import Chargement from '../composants/Chargement.jsx';
import MessageErreur from '../composants/MessageErreur.jsx';
import { CHEMINS } from '../constantes/chemins.js';
import DetailTicket from '../fonctionnalites/tickets/composants/DetailTicket.jsx';
import { useTicket } from '../fonctionnalites/tickets/hooks/useTicket.js';

function PageDetailTicket() {
  const { id } = useParams();
  const { ticket, chargement, erreur, estIntrouvable, supprimer, suppressionEnCours } =
    useTicket(id);

  return (
    <div className="page">
      <div className="entete-page">
        <h1>{ticket ? ticket.enseigne : 'Détail du ticket'}</h1>
        <Link to={CHEMINS.TICKETS} className="bouton bouton--secondaire">
          Retour aux tickets
        </Link>
      </div>

      {chargement && <Chargement />}
      <MessageErreur message={erreur} />
      {estIntrouvable && <p className="texte-discret">Ce ticket n'existe pas ou a été supprimé.</p>}

      {ticket && (
        <DetailTicket
          ticket={ticket}
          onSupprimer={supprimer}
          suppressionEnCours={suppressionEnCours}
        />
      )}
    </div>
  );
}

export default PageDetailTicket;
