// useLectureTicket.js - gère la lecture OCR d'une photo (ou du ticket
// exemple) puis l'analyse du texte obtenu en ticket structuré.
import { useEffect, useRef, useState } from 'react';

import { analyserTexteTicket } from '../../../domaine/analyse-ticket.js';
import { lireTexteTicket } from '../ocr/lecteur-ocr.js';

const CHEMIN_TICKET_EXEMPLE = `${import.meta.env.BASE_URL}ticket-exemple.png`;

export function useLectureTicket() {
  const [enCours, setEnCours] = useState(false);
  const [progression, setProgression] = useState(0);
  const [erreur, setErreur] = useState('');
  // Permet d'interrompre la lecture en cours. Objet extérieur à React : il
  // n'est pas affiché, donc pas besoin d'un état.
  const controleurRef = useRef(null);

  // Si l'utilisateur quitte la page pendant une lecture, on l'interrompt : le
  // worker occupe beaucoup de mémoire, surtout sur téléphone.
  useEffect(() => {
    return () => controleurRef.current?.abort();
  }, []);

  async function lancerLecture(obtenirImage, messageErreur) {
    const controleur = new AbortController();
    controleurRef.current = controleur;
    setEnCours(true);
    setProgression(0);
    setErreur('');
    try {
      const image = await obtenirImage(controleur.signal);
      const texte = await lireTexteTicket(image, setProgression, controleur.signal);
      return analyserTexteTicket(texte);
    } catch {
      // Une lecture interrompue volontairement n'est pas une erreur à afficher.
      if (!controleur.signal.aborted) {
        setErreur(messageErreur);
      }
      return null;
    } finally {
      controleurRef.current = null;
      setEnCours(false);
    }
  }

  function lirePhoto(fichier) {
    return lancerLecture(
      () => fichier,
      'La lecture de la photo a échoué. Vous pouvez saisir le ticket à la main.',
    );
  }

  function lireTicketExemple() {
    return lancerLecture(async (signal) => {
      const reponse = await fetch(CHEMIN_TICKET_EXEMPLE, { signal });
      if (!reponse.ok) {
        throw new Error('Ticket exemple introuvable.');
      }
      return reponse.blob();
    }, 'Impossible de charger le ticket exemple. Veuillez réessayer.');
  }

  return { lirePhoto, lireTicketExemple, enCours, progression, erreur };
}
