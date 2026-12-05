// lecteur-ocr.js - enveloppe de Tesseract.js : crée le worker, lit le texte
// d'une photo de ticket et libère le worker. Seul fichier qui importe
// tesseract.js. La photo ne quitte jamais l'appareil.
import { PSM, createWorker } from 'tesseract.js';

import { preparerImage } from './preparation-image.js';

// Français et anglais : les tickets canadiens sont souvent bilingues
// (« LAIT / MILK ») et contiennent des abréviations anglaises.
const LANGUES = 'fra+eng';

// Lit le texte d'une photo et le renvoie. surProgression(pourcentage) est
// appelée pendant la lecture. signal (AbortSignal) permet d'interrompre la
// lecture : le worker est arrêté et la promesse est rejetée.
export async function lireTexteTicket(fichier, surProgression, signal) {
  const imagePrete = await preparerImage(fichier);
  const worker = await createWorker(LANGUES, 1, {
    logger: (info) => {
      if (info.status === 'recognizing text') {
        surProgression(Math.round(info.progress * 100));
      }
    },
  });

  // Arrêter le worker ne fait jamais répondre recognize() : cette promesse
  // échoue à sa place dès que la lecture est interrompue.
  let signalerAnnulation;
  const annulation = new Promise((_resoudre, rejeter) => {
    signalerAnnulation = () => rejeter(signal.reason);
    signal.addEventListener('abort', signalerAnnulation);
  });

  try {
    // L'interruption a pu arriver pendant la création du worker.
    signal.throwIfAborted();
    // Un ticket est une seule colonne de texte : sans ce mode, un logo ou un
    // code QR en haut du ticket peut empêcher Tesseract de lire la suite.
    await worker.setParameters({ tessedit_pageseg_mode: PSM.SINGLE_BLOCK });
    const { data } = await Promise.race([worker.recognize(imagePrete), annulation]);
    return data.text;
  } finally {
    // Retirer l'écoute : une interruption après la fin de la lecture ne doit
    // plus rien déclencher.
    signal.removeEventListener('abort', signalerAnnulation);
    await worker.terminate();
  }
}
