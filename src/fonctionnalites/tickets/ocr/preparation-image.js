// preparation-image.js - met l'image à une taille adaptée à la lecture OCR
// (agrandit un ticket trop étroit, réduit une photo trop large) et la passe
// en niveaux de gris.

const LARGEUR_MIN = 1200;
const LARGEUR_MAX = 2400;
const HAUTEUR_MAX = 8000;

export function preparerImage(fichier) {
  return new Promise((resoudre, rejeter) => {
    const url = URL.createObjectURL(fichier);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(url);
      let echelle = 1;
      if (image.width < LARGEUR_MIN) {
        echelle = LARGEUR_MIN / image.width;
      } else if (image.width > LARGEUR_MAX) {
        echelle = LARGEUR_MAX / image.width;
      }
      // Évite de créer un canvas trop haut pour les très longs tickets.
      echelle = Math.min(echelle, HAUTEUR_MAX / image.height);

      const canvas = document.createElement('canvas');
      canvas.width = Math.round(image.width * echelle);
      canvas.height = Math.round(image.height * echelle);

      const contexte = canvas.getContext('2d');
      contexte.filter = 'grayscale(100%)';
      contexte.drawImage(image, 0, 0, canvas.width, canvas.height);

      canvas.toBlob((blob) => {
        if (blob) {
          resoudre(blob);
        } else {
          rejeter(new Error("Impossible de préparer l'image."));
        }
      }, 'image/png');
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      rejeter(new Error("Impossible de lire ce fichier d'image."));
    };

    image.src = url;
  });
}
