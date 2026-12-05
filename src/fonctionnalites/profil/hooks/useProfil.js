// useProfil.js - charge le profil de l'utilisateur connecté et permet
// de le mettre à jour.
import { useCallback } from 'react';

import { useChargement } from '../../../hooks/useChargement.js';
import { useSession } from '../../authentification/hooks/useSession.js';
import { lireProfil, modifierProfil } from '../profil.requetes.js';

export function useProfil() {
  const { utilisateur } = useSession();

  // Ce hook n'est utilisé que dans des pages protégées : utilisateur est
  // toujours défini. Le profil est rechargé si le compte connecté change.
  const charger = useCallback(() => lireProfil(utilisateur.id), [utilisateur]);
  const {
    donnees: profil,
    setDonnees: setProfil,
    chargement,
    erreur,
  } = useChargement(charger, null);

  async function enregistrer(modifications) {
    const misAJour = await modifierProfil(utilisateur.id, modifications);
    setProfil(misAJour);
  }

  return { profil, chargement, erreur, enregistrer };
}
