// ApercuPhotoTicket.jsx - aperçu de la photo du ticket sélectionnée pour
// vérifier facilement les articles et les montants lus.
import './ApercuPhotoTicket.css';

function ApercuPhotoTicket({ url }) {
  if (!url) {
    return null;
  }

  return (
    <details open className="carte">
      <summary className="apercu-ticket__titre">Aperçu du ticket</summary>
      <img src={url} alt="Aperçu du ticket sélectionné" className="apercu-ticket__image" />
    </details>
  );
}

export default ApercuPhotoTicket;
