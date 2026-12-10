// PageNouveauTicket.jsx - page d'ajout d'un ticket : photo, lecture OCR,
// correction puis enregistrement (ou saisie manuelle).
import { useEffect, useState } from 'react';

import Chargement from '../composants/Chargement.jsx';
import MessageErreur from '../composants/MessageErreur.jsx';
import ApercuPhotoTicket from '../fonctionnalites/tickets/composants/ApercuPhotoTicket.jsx';
import ImportPhoto from '../fonctionnalites/tickets/composants/ImportPhoto.jsx';
import ProgressionLecture from '../fonctionnalites/tickets/composants/ProgressionLecture.jsx';
import RevisionTicket from '../fonctionnalites/tickets/composants/RevisionTicket.jsx';
import { useCategories } from '../fonctionnalites/tickets/hooks/useCategories.js';
import { useEnregistrementTicket } from '../fonctionnalites/tickets/hooks/useEnregistrementTicket.js';
import { useLectureTicket } from '../fonctionnalites/tickets/hooks/useLectureTicket.js';

function PageNouveauTicket() {
  const { categories, chargement, erreur: erreurCategories } = useCategories();
  const { lirePhoto, enCours, progression, erreur: erreurOcr } = useLectureTicket();
  const { enregistrer } = useEnregistrementTicket();
  const [ticketLu, setTicketLu] = useState(null);
  // Incrémenté après chaque lecture OCR pour réinitialiser RevisionTicket.
  const [versionFormulaire, setVersionFormulaire] = useState(0);
  // Adresse locale (blob:) de la photo choisie, pour l'afficher pendant la
  // correction. La photo reste dans le navigateur.
  const [apercuUrl, setApercuUrl] = useState('');

  // Libère l'adresse locale créée par URL.createObjectURL quand la photo
  // change ou que l'utilisateur quitte la page.
  useEffect(() => {
    return () => {
      if (apercuUrl) {
        URL.revokeObjectURL(apercuUrl);
      }
    };
  }, [apercuUrl]);

  async function gererPhoto(fichier) {
    setApercuUrl(URL.createObjectURL(fichier));
    const resultat = await lirePhoto(fichier);
    if (resultat) {
      setTicketLu(resultat);
      setVersionFormulaire((version) => version + 1);
    }
  }

  return (
    <div className="page">
      <h1>Nouveau ticket</h1>

      <ImportPhoto onFichier={gererPhoto} disabled={enCours} />
      <ApercuPhotoTicket url={apercuUrl} />
      {enCours && <ProgressionLecture progression={progression} />}
      <MessageErreur message={erreurOcr} />

      {chargement && <Chargement />}
      <MessageErreur message={erreurCategories} />

      {!chargement && categories.length > 0 && (
        <RevisionTicket
          key={versionFormulaire}
          ticketInitial={ticketLu}
          categories={categories}
          onEnregistrer={enregistrer}
        />
      )}
    </div>
  );
}

export default PageNouveauTicket;
