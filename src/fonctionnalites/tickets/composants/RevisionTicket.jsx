// RevisionTicket.jsx - formulaire de vérification du ticket lu :
// enseigne, date, articles et total corrigibles avant l'enregistrement. Sert
// aussi à la saisie manuelle. L'état est porté par useRevisionTicket.
import Bouton from '../../../composants/Bouton.jsx';
import Champ from '../../../composants/Champ.jsx';
import MessageErreur from '../../../composants/MessageErreur.jsx';
import { formaterMontant } from '../../../utilitaires/format-montant.js';
import { useRevisionTicket } from '../hooks/useRevisionTicket.js';
import LigneArticle from './LigneArticle.jsx';

// ticketInitial : ticket lu par l'OCR, ou null pour une saisie manuelle.
function RevisionTicket({ ticketInitial, categories, onEnregistrer }) {
  const formulaire = useRevisionTicket(ticketInitial, categories, onEnregistrer);

  function gererEnvoi(evenement) {
    evenement.preventDefault();
    formulaire.envoyer();
  }

  return (
    <form className="carte formulaire" onSubmit={gererEnvoi}>
      <h2>Détails du ticket</h2>

      <Champ
        libelle="Magasin"
        placeholder="Ex. : Maxi, IGA, Metro"
        required
        maxLength={100}
        value={formulaire.enseigne}
        onChange={(evenement) => formulaire.setEnseigne(evenement.target.value)}
      />

      <Champ
        libelle="Date d'achat"
        type="date"
        required
        value={formulaire.dateAchat}
        onChange={(evenement) => formulaire.setDateAchat(evenement.target.value)}
      />

      <h3>Articles</h3>
      <div className="liste-simple">
        {formulaire.articles.map((article) => (
          <LigneArticle
            key={article.cleLocale}
            article={article}
            categories={categories}
            onModifier={(champ, valeur) =>
              formulaire.modifierArticle(article.cleLocale, champ, valeur)
            }
            onSupprimer={() => formulaire.supprimerArticle(article.cleLocale)}
          />
        ))}
      </div>

      <div>
        <Bouton variante="secondaire" onClick={formulaire.ajouterArticle}>
          + Ajouter un article
        </Bouton>
      </div>

      <Champ
        libelle="Taxes ($)"
        inputMode="decimal"
        value={formulaire.taxes}
        onChange={(evenement) => formulaire.setTaxes(evenement.target.value)}
      />

      <p>
        <strong>Total : {formaterMontant(formulaire.totalCents)}</strong>
      </p>

      <MessageErreur message={formulaire.erreurs} />

      <div>
        <Bouton type="submit" disabled={formulaire.enCours}>
          {formulaire.enCours ? 'Enregistrement…' : 'Enregistrer le ticket'}
        </Bouton>
      </div>
    </form>
  );
}

export default RevisionTicket;
