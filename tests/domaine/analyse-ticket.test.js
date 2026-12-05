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

test('analyserTexteTicket reconnaît les prix avec $ et retire les codes-barres', () => {
  const texte = `
    A . » 5% ç 9
    BA FARFALLE 076808011120   2,44 $D
    KETCHUP 1L  057000002990   5,77 $D
    SOUS-TOTAL                 8,21 $
    TPS 5,0000 %               0,41 $
    TVQ 9,9750 %               0,82 $
    TOTAL                      9,44 $
  `;

  const ticket = analyserTexteTicket(texte);

  assert.equal(ticket.enseigne, '');
  assert.equal(ticket.taxesCents, 123);
  assert.equal(ticket.totalCents, 944);
  assert.equal(ticket.articles.length, 2);
  assert.equal(ticket.articles[0].nom, 'Ba farfalle');
  assert.equal(ticket.articles[0].prixCents, 244);
  assert.equal(ticket.articles[1].nom, 'Ketchup 1l');
  assert.equal(ticket.articles[1].prixCents, 577);
});
