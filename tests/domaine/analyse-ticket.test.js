// analyse-ticket.test.js - tests de l'analyse du texte brut d'un ticket.
import assert from 'node:assert/strict';
import test from 'node:test';

import { analyserTexteTicket, trouverDate } from '../../src/domaine/analyse-ticket.js';

test('trouverDate reconnaît les formats courants', () => {
  assert.equal(trouverDate('Date : 2026-11-20'), '2026-11-20');
  assert.equal(trouverDate('20/11/2026 14:30'), '2026-11-20');
  assert.equal(trouverDate('09/23/26 12:08:16'), '2026-09-23');
  assert.equal(trouverDate('sans date'), '');
});

test('analyserTexteTicket extrait enseigne, date, articles, taxes et total', () => {
  const texte = `
    MAXI CHICOUTIMI
    2026-11-20
    LAIT 2% 4L        5,49
    POMMES GALA       3.99 F
    SOUS-TOTAL        9,48
    TPS               0,47
    TVQ               0,95
    TOTAL            10,90
    VISA             10,90
  `;

  const ticket = analyserTexteTicket(texte);

  assert.equal(ticket.enseigne, 'Maxi');
  assert.equal(ticket.dateAchat, '2026-11-20');
  assert.equal(ticket.taxesCents, 142);
  assert.equal(ticket.totalCents, 1090);
  assert.equal(ticket.articles.length, 2);
  assert.equal(ticket.articles[0].nom, 'Lait 2% 4l');
  assert.equal(ticket.articles[0].prixCents, 549);
  assert.equal(ticket.articles[1].prixCents, 399);
});

test('analyserTexteTicket reconnaît les prix avec $ et bruit OCR, et associe le poids au nom au-dessus', () => {
  const texte = `
    A . » 5% ç 9
    BA FARFALLE 076808011120   2,44 $D ° = 4
    KETCHUP 1L  057000002990   5,77 sD e
    BANANES 643126040110
    0,605 kg @ 1,72 $/kg       1,04 $D
    PRIX REGULIER 9,49 $ VOUS AVEZ
    ECONOMISE 3,80 $
    SOUS-TOTAL                 9,25 $S 3
    TPS 5,0000 %               0,46 $
    TVQ 9,9750 %               0,92 $
    TOTAL                     10,63 $
    10,63 $ ACHAT TOTAL
  `;

  const ticket = analyserTexteTicket(texte);

  assert.equal(ticket.enseigne, '');
  assert.equal(ticket.taxesCents, 138);
  assert.equal(ticket.totalCents, 1063);
  assert.equal(ticket.articles.length, 3);
  assert.equal(ticket.articles[0].nom, 'Ba farfalle');
  assert.equal(ticket.articles[0].prixCents, 244);
  assert.equal(ticket.articles[1].nom, 'Ketchup 1l');
  assert.equal(ticket.articles[1].prixCents, 577);
  assert.equal(ticket.articles[2].nom, 'Bananes');
  assert.equal(ticket.articles[2].prixCents, 104);
});

test('analyserTexteTicket nettoie les parasites des bords sur le nom et le poids', () => {
  const texte = `
    Ÿ KETCHUP 1L  057000002990   5,77 $D
    Sea) BF MI-MAIG              8,28 $D
    À TORTELLINI ~~              5,87 $D
    BANANES ; an                 1,04 $D
    BOEUF HCHE M 220498000000
    Se 1,364 ke @ 13,98 s/ks    19,07 $D
  `;

  const ticket = analyserTexteTicket(texte);

  assert.deepEqual(
    ticket.articles.map((article) => article.nom),
    ['Ketchup 1l', 'Bf mi-maig', 'Tortellini', 'Bananes', 'Boeuf hche m'],
  );
});
