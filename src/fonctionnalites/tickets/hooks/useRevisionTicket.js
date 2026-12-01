// useRevisionTicket.js - état du formulaire de révision d'un ticket (champs,
// articles, erreurs, envoi). Les règles de calcul et de conversion viennent
// de domaine/formulaire-ticket.js.
import { useState } from 'react';

import {
  calculerTotalCents,
  convertirFormulaireEnTicket,
  creerArticleVide,
  modifierChampArticle,
  preparerArticles,
} from '../../../domaine/formulaire-ticket.js';
import { centsVersTexte } from '../../../domaine/montants.js';
import { validerTicket } from '../../../domaine/validation.js';
import { dateDuJour } from '../../../utilitaires/format-date.js';

// Clé d'un article tant qu'il n'est pas enregistré (il n'a pas encore d'id) :
// React s'en sert pour suivre chaque ligne. Un simple compteur suffit, elle doit
// seulement être unique dans la page. crypto.randomUUID() ne convenait pas : il
// n'existe qu'en HTTPS, donc le formulaire plantait sur un téléphone qui ouvre
// le site de développement par http://<adresse-ip>:5173. Le compteur change à
// chaque appel : il reste ici, hors de domaine/, qui ne contient que des
// fonctions pures.
let dernierNumeroArticle = 0;

function ajouterCleLocale(article) {
  dernierNumeroArticle += 1;
  return { ...article, cleLocale: `article-${dernierNumeroArticle}` };
}

// ticketInitial : ticket lu par l'OCR, ou null pour une saisie manuelle.
// onEnregistrer reçoit le ticket converti ; s'il lève une erreur, elle est
// affichée dans le formulaire.
export function useRevisionTicket(ticketInitial, categories, onEnregistrer) {
  const [enseigne, setEnseigne] = useState(ticketInitial?.enseigne ?? '');
  const [dateAchat, setDateAchat] = useState(ticketInitial?.dateAchat || dateDuJour());
  const [taxes, setTaxes] = useState(
    ticketInitial ? centsVersTexte(ticketInitial.taxesCents) : '0,00',
  );
  const [articles, setArticles] = useState(() =>
    preparerArticles(ticketInitial, categories).map(ajouterCleLocale),
  );
  const [erreurs, setErreurs] = useState([]);
  const [enCours, setEnCours] = useState(false);

  function modifierArticle(cleLocale, champ, valeur) {
    setArticles((liste) =>
      liste.map((article) =>
        article.cleLocale === cleLocale
          ? modifierChampArticle(article, champ, valeur, categories)
          : article,
      ),
    );
  }

  function ajouterArticle() {
    setArticles((liste) => [...liste, ajouterCleLocale(creerArticleVide(categories))]);
  }

  function supprimerArticle(cleLocale) {
    setArticles((liste) => liste.filter((article) => article.cleLocale !== cleLocale));
  }

  async function envoyer() {
    const formulaire = { enseigne, dateAchat, taxes, articles };
    const listeErreurs = validerTicket(formulaire);
    if (listeErreurs.length > 0) {
      setErreurs(listeErreurs);
      return;
    }

    setErreurs([]);
    setEnCours(true);
    try {
      await onEnregistrer(convertirFormulaireEnTicket(formulaire));
    } catch (err) {
      setErreurs([err.message]);
      setEnCours(false);
    }
  }

  return {
    enseigne,
    setEnseigne,
    dateAchat,
    setDateAchat,
    taxes,
    setTaxes,
    articles,
    totalCents: calculerTotalCents(articles, taxes),
    erreurs,
    enCours,
    modifierArticle,
    ajouterArticle,
    supprimerArticle,
    envoyer,
  };
}
