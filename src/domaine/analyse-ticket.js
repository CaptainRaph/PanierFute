// analyse-ticket.js - transforme le texte brut lu par l'OCR en ticket
// structuré (enseigne, date, articles, taxes, total). Fonctions pures.

import { ENSEIGNES } from '../donnees/dictionnaire-enseignes.js';
import { nettoyerLibelle } from './classification.js';
import { texteVersCents } from './montants.js';
import { normaliserTexte } from './texte.js';

// Une ligne d'article contient un libellé suivi du dernier prix de la ligne
// (« 5,49 F », « 2,44 $D », « 1,96 $D ° = 4 »), en tolérant quelques
// caractères de code taxe ou de bruit OCR après le prix.
const LIGNE_AVEC_PRIX = /^(.*[a-zA-Z].*?)\s+(\d+[.,]\d{2})(?!.*\d+[.,]\d{2}).{0,15}$/;

// Lignes qui ont un prix mais ne sont pas des articles.
const MOTS_A_IGNORER = [
  'sous-total',
  'sous total',
  'subtotal',
  'prix regulier',
  'vous avez',
  'achat total',
  'visa',
  'mastercard',
  'debit',
  'credit',
  'comptant',
  'monnaie',
  'change',
  'solde',
  'rabais',
  'economie',
  'economise',
];

const MOTS_TAXES = ['tps', 'tvq', 'tvh', 'tva', 'taxe', 'taxes', 'gst', 'qst', 'hst'];

// Ligne de poids ou de lot placée sous le nom de l'article (« 0,430 kg @ 4,23 $/kg »).
const SOUS_LIGNE_POIDS = /^\d|\d+[.,]\d{2,3}\s*(?:k[gse]|g\b)|@/i;

// Retire les codes-barres (6 chiffres ou plus) et les parasites lus sur les
// bords du ticket (« Ÿ ketchup 1l » -> « Ketchup 1l »).
function nettoyerNomArticle(libelle) {
  const propre = libelle
    .replace(/\b\d{6,}\b/g, '')
    .replace(/^.{1,8}\)\s*/, '')
    .replace(/\s*[;|]\s*\S{1,3}$/, '')
    .replace(/^[^a-zA-Z0-9\u00C0-\u017F]+|[^a-zA-Z0-9\u00C0-\u017F%]+$/g, '')
    .replace(/^[^\d\s]\s+(?=[a-zA-Z\u00C0-\u017F]{3})/, '')
    .trim();
  return nettoyerLibelle(propre || libelle);
}

// Cherche une date « 2026-11-20 », « 20/11/2026 » ou « 09/23/26 » (MM/JJ/AA
// fréquent au Canada) dans le texte. Renvoie « AAAA-MM-JJ » ou une chaîne vide.
export function trouverDate(texte) {
  const anneeDabord = texte.match(/(\d{4})[-/.](\d{2})[-/.](\d{2})/);
  if (anneeDabord) {
    return `${anneeDabord[1]}-${anneeDabord[2]}-${anneeDabord[3]}`;
  }
  const deuxChiffres = texte.match(/(\d{2})[-/.](\d{2})[-/.](\d{2,4})/);
  if (deuxChiffres) {
    const annee = deuxChiffres[3].length === 2 ? `20${deuxChiffres[3]}` : deuxChiffres[3];
    // Si le second nombre dépasse 12, la date est au format mois/jour (ex. : 09/23/26).
    const estMoisDabord = Number(deuxChiffres[2]) > 12 && Number(deuxChiffres[1]) <= 12;
    const mois = estMoisDabord ? deuxChiffres[1] : deuxChiffres[2];
    const jour = estMoisDabord ? deuxChiffres[2] : deuxChiffres[1];
    return `${annee}-${mois}-${jour}`;
  }
  return '';
}

// Cherche une enseigne connue dans les premières lignes ; sinon, renvoie une
// chaîne vide pour éviter de remplir le champ avec du bruit (code QR, adresse).
export function trouverEnseigne(lignes) {
  const debut = lignes.slice(0, 10).map(normaliserTexte);
  for (const enseigne of ENSEIGNES) {
    if (debut.some((ligne) => ligne.includes(normaliserTexte(enseigne)))) {
      return enseigne;
    }
  }
  return '';
}

export function analyserTexteTicket(texte) {
  const lignes = texte
    .split('\n')
    .map((ligne) => ligne.trim())
    .filter((ligne) => ligne !== '');

  const ticket = {
    enseigne: trouverEnseigne(lignes),
    dateAchat: trouverDate(texte),
    taxesCents: 0,
    totalCents: null,
    articles: [],
  };

  // Sur certains tickets (Walmart), un article au poids s'écrit sur deux
  // lignes : le nom au-dessus (« BANANES »), puis le poids et le prix en
  // dessous (« 0,605 kg @ 1,72 $/kg  1,04 $D »).
  let libellePrecedent = '';

  for (const ligne of lignes) {
    const correspondance = ligne.match(LIGNE_AVEC_PRIX);
    if (!correspondance) {
      if (/[a-zA-Z]{2}/.test(ligne)) {
        libellePrecedent = ligne;
      }
      continue;
    }

    const libelle = correspondance[1].trim();
    const prixCents = texteVersCents(correspondance[2]);
    const libelleNormalise = normaliserTexte(libelle);
    const mots = libelleNormalise.split(/[^a-z]+/);

    if (MOTS_A_IGNORER.some((mot) => libelleNormalise.includes(mot))) {
      libellePrecedent = '';
      continue;
    }
    if (mots.includes('total')) {
      ticket.totalCents = prixCents;
    } else if (MOTS_TAXES.some((mot) => mots.includes(mot))) {
      ticket.taxesCents += prixCents;
    } else {
      const estSousLignePoids = SOUS_LIGNE_POIDS.test(libelle) && libellePrecedent !== '';
      const texteArticle = estSousLignePoids ? libellePrecedent : libelle;
      ticket.articles.push({
        libelleBrut: texteArticle,
        nom: nettoyerNomArticle(texteArticle),
        prixCents,
      });
    }
    libellePrecedent = '';
  }

  return ticket;
}
