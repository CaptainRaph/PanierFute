// DetailTicket.jsx - contenu d'un ticket enregistré (articles, taxes, total),
// lien de modification et bouton de suppression avec une étape de confirmation.
import { useState } from 'react';
import { Link } from 'react-router';

import Bouton from '../../../composants/Bouton.jsx';
import { construireCheminModificationTicket } from '../../../constantes/chemins.js';
import { formaterDate } from '../../../utilitaires/format-date.js';
import { formaterMontant } from '../../../utilitaires/format-montant.js';

function DetailTicket({ ticket, onSupprimer, suppressionEnCours }) {
  // Vrai après le premier clic sur « Supprimer » : la suppression demande un
  // second clic, car elle est définitive.
  const [confirmation, setConfirmation] = useState(false);

  return (
    <section className="carte">
      <p className="texte-discret">Acheté le {formaterDate(ticket.date_achat)}</p>

      <table className="tableau">
        <thead>
          <tr>
            <th>Article</th>
            <th>Catégorie</th>
            <th className="nombre">Qté</th>
            <th className="nombre">Prix</th>
          </tr>
        </thead>
        <tbody>
          {ticket.articles.map((article) => (
            <tr key={article.id}>
              <td>{article.nom}</td>
              <td>{article.categories.nom}</td>
              <td className="nombre">{article.quantite}</td>
              <td className="nombre">{formaterMontant(article.prix_cents)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="texte-discret">Taxes : {formaterMontant(ticket.taxes_cents)}</p>
      <p>
        <strong>Total : {formaterMontant(ticket.total_cents)}</strong>
      </p>

      <div className="groupe-boutons">
        <Link
          to={construireCheminModificationTicket(ticket.id)}
          className="bouton bouton--secondaire"
        >
          Modifier ce ticket
        </Link>
        {!confirmation ? (
          <Bouton variante="danger" onClick={() => setConfirmation(true)}>
            Supprimer ce ticket
          </Bouton>
        ) : (
          <>
            <Bouton variante="danger" disabled={suppressionEnCours} onClick={onSupprimer}>
              {suppressionEnCours ? 'Suppression…' : 'Confirmer la suppression'}
            </Bouton>
            <Bouton variante="secondaire" onClick={() => setConfirmation(false)}>
              Annuler
            </Bouton>
          </>
        )}
      </div>
    </section>
  );
}

export default DetailTicket;
