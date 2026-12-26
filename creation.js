/* =============================================
   AD SHOP — creation.js
   Affiche la création d'un client (lien ?c=...)
   ============================================= */
import { db } from './firebase.js';
import { ref, get } from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js';

const $ = id => document.getElementById(id);
const cle = new URLSearchParams(location.search).get('c') || '';

async function afficher() {
  if (!/^[-\w]{10,40}$/.test(cle)) {
    $('cr-etat').textContent = 'Lien invalide.';
    return;
  }

  try {
    const snap = await get(ref(db, 'creations_tshirt/' + cle));
    if (!snap.exists()) {
      $('cr-etat').textContent = 'Création introuvable.';
      return;
    }

    const d = snap.val();
    // sécurité : on n'affiche que de vraies images JPEG
    if (typeof d.img !== 'string' || !d.img.startsWith('data:image/jpeg;base64,')) {
      $('cr-etat').textContent = 'Image invalide.';
      return;
    }

    $('cr-img').src = d.img;
    $('cr-dl').href = d.img;
    $('cr-dl').download = 'tshirt-' + cle + '.jpg';
    $('cr-texte').textContent = d.texte;                       // textContent : pas d'injection HTML
    $('cr-date').textContent = 'Créé le ' + new Date(d.date).toLocaleString('fr-FR');

    $('cr-etat').hidden = true;
    $('cr-zone').hidden = false;
  } catch (e) {
    console.error(e);
    $('cr-etat').textContent = 'Impossible de charger la création (vérifie la connexion).';
  }
}

afficher();