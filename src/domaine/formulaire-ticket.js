// formulaire-ticket.js - règles du formulaire de révision d'un ticket :
// préparation des articles, catégorie devinée, total et conversion en données
// à enregistrer. Fonctions pures.

import { CATEGORIE_PAR_DEFAUT, trouverCategorie } from './classification.js';
import { additionnerCents, centsVersTexte, texteVersCents } from './montants.js';
import { lireQuantite } from './validation.js';

// Les articles du formulaire gardent leurs valeurs en texte, telles que
// tapées dans les champs (« 3,99 », « 0,5 ») : elles ne sont converties
// (cents, nombres) qu'au moment de l'enregistrement.

// Renvoie l'id de la catégorie de clé « cle » dans la liste chargée depuis la
// base, ou celui de la première catégorie si la clé est inconnue.
export function trouverIdCategorie(categories, cle) {
  const trouvee = categories.find((categorie) => categorie.cle === cle);
  return trouvee ? trouvee.id : (categories[0]?.id ?? 1);
}

// Article vide, point de départ d'une saisie manuelle.
export function creerArticleVide(categories) {
  return {
    libelleBrut: null,
    nom: '',
    quantite: '1',
    prix: '',
    categorieId: trouverIdCategorie(categories, CATEGORIE_PAR_DEFAUT),
    categorieChoisie: false,
  };
}

// Articles du formulaire à partir du ticket lu par l'OCR, ou un seul article
// vide pour une saisie manuelle (ticketLu vaut alors null).
export function preparerArticles(ticketLu, categories) {
  if (!ticketLu || ticketLu.articles.length === 0) {
    return [creerArticleVide(categories)];
  }
  return ticketLu.articles.map((article) => ({
    libelleBrut: article.libelleBrut ?? null,
    nom: article.nom,
    quantite: '1',
    prix: centsVersTexte(article.prixCents),
    categorieId: trouverIdCategorie(categories, trouverCategorie(article.nom)),
    categorieChoisie: false,
  }));
}

// Renvoie l'article avec la nouvelle valeur du champ. Tant que l'utilisateur
// n'a pas choisi la catégorie lui-même, elle est devinée à partir du nom ; dès
// qu'il la choisit, elle ne change plus quand le nom change.
export function modifierChampArticle(article, champ, valeur, categories) {
  const misAJour = { ...article, [champ]: valeur };
  if (champ === 'categorieId') {
    misAJour.categorieChoisie = true;
  }
  if (champ === 'nom' && !article.categorieChoisie) {
    misAJour.categorieId = trouverIdCategorie(categories, trouverCategorie(valeur));
  }
  return misAJour;
}

// Total du ticket en cents (articles + taxes). Un montant en cours de saisie,
// pas encore valide, compte pour 0 : le total suit la frappe sans erreur.
export function calculerTotalCents(articles, taxes) {
  const prixArticles = articles.map((article) => texteVersCents(article.prix) ?? 0);
  return additionnerCents(prixArticles) + (texteVersCents(taxes) ?? 0);
}

// Convertit les champs du formulaire, déjà validés par validerTicket, en
// données attendues par enregistrerTicket (montants en cents, colonnes des
// articles en snake_case comme en base).
export function convertirFormulaireEnTicket({ enseigne, dateAchat, taxes, articles }) {
  return {
    enseigne: enseigne.trim(),
    dateAchat,
    taxesCents: texteVersCents(taxes),
    totalCents: calculerTotalCents(articles, taxes),
    articles: articles.map((article) => ({
      libelle_brut: article.libelleBrut,
      nom: article.nom.trim(),
      quantite: lireQuantite(article.quantite),
      prix_cents: texteVersCents(article.prix),
      categorie_id: article.categorieId,
    })),
  };
}
