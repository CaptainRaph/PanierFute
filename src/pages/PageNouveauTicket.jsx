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
  const {
    lirePhoto,
    lireTicketExemple,
    enCours,
    progression,
    erreur: erreurOcr,
  } = useLectureTicket();
  const { enregistrer } = useEnregistrementTicket();
  const [ticketLu, setTicketLu] = useState(null);
  // Incrémenté après chaque lecture OCR pour réinitialiser RevisionTicket.
  const [versionFormulaire, setVersionFormulaire] = useState(0);
  // Aperçu du ticket sélectionné (fichier local via blob: ou ticket exemple).
  const [apercuUrl, setApercuUrl] = useState('');

  // Libère l'URL locale créée par URL.createObjectURL quand l'aperçu change
  // ou que l'utilisateur quitte la page.
  useEffect(() => {
    return () => {
      if (apercuUrl.startsWith('blob:')) {
        URL.revokeObjectURL(apercuUrl);
      }
    };
  }, [apercuUrl]);

  async function lancerAnalyse(action) {
    const resultat = await action();
    if (resultat) {
      setTicketLu(resultat);
      setVersionFormulaire((version) => version + 1);
    }
  }

  function gererPhoto(fichier) {
    setApercuUrl(URL.createObjectURL(fichier));
    lancerAnalyse(() => lirePhoto(fichier));
  }

  function gererExemple(exemple) {
    setApercuUrl(exemple.cheminImage);
    lancerAnalyse(() => lireTicketExemple(exemple.cheminImage));
  }

  return (
    <div className="page">
      <h1>Nouveau ticket</h1>

      <ImportPhoto onFichier={gererPhoto} onTesterExemple={gererExemple} disabled={enCours} />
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
