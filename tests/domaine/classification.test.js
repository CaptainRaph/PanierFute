// classification.test.js - tests du classement des articles.
import assert from 'node:assert/strict';
import test from 'node:test';

import {
  CATEGORIE_PAR_DEFAUT,
  nettoyerLibelle,
  trouverCategorie,
} from '../../src/domaine/classification.js';

test('trouverCategorie reconnaît les mots-clés courants', () => {
  assert.equal(trouverCategorie('POMMES GALA'), 'fruits-legumes');
  assert.equal(trouverCategorie('LAITUE ROMAINE'), 'fruits-legumes');
  assert.equal(trouverCategorie('LAIT 2% 4L'), 'produits-laitiers');
  assert.equal(trouverCategorie('POULET ENTIER'), 'viandes-poissons');
  assert.equal(trouverCategorie('Pâtes spaghetti'), 'epicerie');
});

test('trouverCategorie renvoie la catégorie par défaut si aucun mot ne correspond', () => {
  assert.equal(trouverCategorie('ARTICLE INCONNU'), CATEGORIE_PAR_DEFAUT);
});

test('nettoyerLibelle rend un libellé en majuscules plus lisible', () => {
  assert.equal(nettoyerLibelle('  LAIT  2%   4L '), 'Lait 2% 4l');
});

test("trouverCategorie ne confond pas un mot-clé avec le début d'un autre mot", () => {
  assert.equal(trouverCategorie('Ailes de poulet'), 'viandes-poissons');
  assert.equal(trouverCategorie('Pâté chinois'), CATEGORIE_PAR_DEFAUT);
  assert.equal(trouverCategorie('Sachets de thé'), 'boissons');
});

test("trouverCategorie donne la priorité au produit plutôt qu'à l'ingrédient", () => {
  assert.equal(trouverCategorie('JUS ORANGE'), 'boissons');
  assert.equal(trouverCategorie('SAUCE TOMATE'), 'epicerie');
  assert.equal(trouverCategorie('SAVON VAISSELLE'), 'maison');
  assert.equal(trouverCategorie('Savon'), 'hygiene');
  assert.equal(trouverCategorie('Oranges'), 'fruits-legumes');
});

// Articles des tickets d'exemple imprimés pour la démonstration et les tests
// d'utilisabilité : ils doivent tous être bien classés.
test("trouverCategorie classe tous les articles des tickets d'exemple", () => {
  const attendus = {
    'LAIT 2% 4L': 'produits-laitiers',
    'POMMES GALA': 'fruits-legumes',
    'POULET ENTIER': 'viandes-poissons',
    'PAIN TRANCHE': 'boulangerie',
    'PATES SPAGHETTI': 'epicerie',
    'OEUFS 12 UN': 'produits-laitiers',
    'FROMAGE CHEDDAR': 'produits-laitiers',
    'SAVON VAISSELLE': 'maison',
    BANANES: 'fruits-legumes',
    'FRAISES 454G': 'fruits-legumes',
    'YOGOURT GREC': 'produits-laitiers',
    'GRUAU AVOINE': 'epicerie',
    'JUS ORANGE': 'boissons',
    'LAITUE ROMAINE': 'fruits-legumes',
    'TOMATES CERISES': 'fruits-legumes',
    'BOEUF HACHE': 'viandes-poissons',
    'TORTILLAS BLE': 'boulangerie',
    'FROMAGE MOZZARELLA': 'produits-laitiers',
    'SAUCE TOMATE': 'epicerie',
    'RIZ BASMATI': 'epicerie',
    SHAMPOOING: 'hygiene',
    'ESSUIE-TOUT': 'maison',
    DENTIFRICE: 'hygiene',
  };
  for (const [libelle, categorie] of Object.entries(attendus)) {
    assert.equal(trouverCategorie(libelle), categorie, libelle);
  }
});

test('trouverCategorie reconnaît les mots qui dépendaient du début de mot', () => {
  assert.equal(trouverCategorie('Poireaux'), 'fruits-legumes');
  assert.equal(trouverCategorie('Shampooing'), 'hygiene');
  assert.equal(trouverCategorie('Mayonnaise'), 'epicerie');
  assert.equal(trouverCategorie('Vinaigrette'), 'epicerie');
});
