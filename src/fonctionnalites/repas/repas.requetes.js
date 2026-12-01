// repas.requetes.js - lecture des noms d'aliments en stock pour suggérer
// des idées de repas.
import { client } from '../../services/supabase.js';
import { verifierReponseSupabase } from '../../services/erreur-requete.js';

export async function listerAlimentsDisponibles() {
  return verifierReponseSupabase(await client.from('inventaire').select('id, nom'));
}
