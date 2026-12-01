// formulaire-ticket.test.js - tests des règles du formulaire de révision
// d'un ticket.
import assert from 'node:assert/strict';
import test from 'node:test';

import {
  calculerTotalCents,
  convertirFormulaireEnTicket,
  creerArticleVide,
  modifierChampArticle,
  preparerArticles,
  trouverIdCategorie,
} from '../../src/domaine/formulaire-ticket.js';

// Extrait de la table categories, telle que chargée depuis Supabase.
const CATEGORIES = [
  { id: 1, cle: 'fruits-legumes', nom: 'Fruits et légumes' },
  { id: 3, cle: 'produits-laitiers', nom: 'Produits laitiers et œufs' },
  { id: 11, cle: 'autre', nom: 'Autre' },
];

test("trouverIdCategorie renvoie l'id de la clé, ou la première catégorie", () => {
  assert.equal(trouverIdCategorie(CATEGORIES, 'produits-laitiers'), 3);
  assert.equal(trouverIdCategorie(CATEGORIES, 'cle-inconnue'), 1);
});

test('preparerArticles crée un article vide pour une saisie manuelle', () => {
  assert.deepEqual(preparerArticles(null, CATEGORIES), [creerArticleVide(CATEGORIES)]);
  assert.equal(creerArticleVide(CATEGORIES).categorieId, 11);
});

test('preparerArticles reprend les articles lus et devine leur catégorie', () => {
  const ticketLu = {
    articles: [{ libelleBrut: 'LAIT 2% 4L', nom: 'Lait 2% 4l', prixCents: 549 }],
  };
  assert.deepEqual(preparerArticles(ticketLu, CATEGORIES), [
    {
      libelleBrut: 'LAIT 2% 4L',
      nom: 'Lait 2% 4l',
      quantite: '1',
      prix: '5,49',
      categorieId: 3,
      categorieChoisie: false,
    },
  ]);
});

test("modifierChampArticle devine la catégorie tant qu'elle n'est pas choisie", () => {
  const article = creerArticleVide(CATEGORIES);
  const renomme = modifierChampArticle(article, 'nom', 'Pommes', CATEGORIES);
  assert.equal(renomme.categorieId, 1);
});

test("modifierChampArticle garde la catégorie choisie par l'utilisateur", () => {
  const article = creerArticleVide(CATEGORIES);
  const choisi = modifierChampArticle(article, 'categorieId', 3, CATEGORIES);
  assert.equal(choisi.categorieChoisie, true);
  const renomme = modifierChampArticle(choisi, 'nom', 'Pommes', CATEGORIES);
  assert.equal(renomme.categorieId, 3);
});

test('calculerTotalCents additionne articles et taxes, en ignorant les saisies invalides', () => {
  const articles = [{ prix: '3,99' }, { prix: '1,50' }, { prix: '2,' }];
  assert.equal(calculerTotalCents(articles, '0,75'), 624);
  assert.equal(calculerTotalCents(articles, ''), 549);
});

test('convertirFormulaireEnTicket convertit les champs en données à enregistrer', () => {
  const formulaire = {
    enseigne: '  Maxi ',
    dateAchat: '2026-11-20',
    taxes: '0,50',
    articles: [
      { libelleBrut: null, nom: ' Pommes ', quantite: '0,5', prix: '2,00', categorieId: 1 },
    ],
  };
  assert.deepEqual(convertirFormulaireEnTicket(formulaire), {
    enseigne: 'Maxi',
    dateAchat: '2026-11-20',
    taxesCents: 50,
    totalCents: 250,
    articles: [
      { libelle_brut: null, nom: 'Pommes', quantite: 0.5, prix_cents: 200, categorie_id: 1 },
    ],
  });
});
