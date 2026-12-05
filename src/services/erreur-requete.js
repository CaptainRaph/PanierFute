// erreur-requete.js - transforme la réponse d'une requête Supabase : renvoie
// les données, ou lance une erreur avec un message clair en français.

// Messages d'erreur de Supabase que l'on sait traduire ou reformuler.
const TRADUCTIONS = {
  'Invalid login credentials': 'Courriel ou mot de passe incorrect.',
  'User already registered': 'Un compte existe déjà avec ce courriel.',
  // Levé par la fonction SQL modifier_ticket.
  'Ticket introuvable.': "Ce ticket n'existe pas ou a été supprimé.",
  'Email not confirmed':
    "Votre courriel n'est pas encore confirmé : veuillez vérifier votre boîte de réception.",
};

// S'utilise ainsi : const tickets = verifierReponseSupabase(await client.from(...)...);
export function verifierReponseSupabase({ data, error }) {
  if (error) {
    // Le message d'origine de Supabase n'est affiché qu'en développement, pour
    // déboguer : en production, la console reste vide.
    if (import.meta.env.DEV) {
      console.error(error);
    }
    throw new Error(
      TRADUCTIONS[error.message] ?? 'Une erreur est survenue. Veuillez réessayer plus tard.',
    );
  }
  return data;
}
