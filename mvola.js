/* ═══════════════════════════════════════════
   AD SHOP — mvola.js
   Logique page paiement Mvola
   Charger APRÈS panier.js
═══════════════════════════════════════════ */

const EJS_SERVICE  = 'service_tntj6kf';
const EJS_TEMPLATE = 'template_hyjsnud';
const EJS_PUBLIC   = 'kkhG9zr1it2395kww';
const EMAIL_TO     = 'drimsofficiel7@gmail.com';
const WHATSAPP     = '261342070787';
const TAUX_MV      = 500;
const SITE_URL = 'https://adjmal05.github.io/AD.shop/';

document.addEventListener('DOMContentLoaded', () => {
  const total = parseInt(localStorage.getItem('adshop_total') || '0');
  const euro  = (total / TAUX_MV).toFixed(0);

  const elAr = document.getElementById('mv-montant-ar');
  const elEu = document.getElementById('mv-montant-eu');
  const elTot = document.getElementById('mv-total-display');

  if (elAr)  elAr.textContent  = total.toLocaleString('fr-FR') + ' Fc';
  if (elEu)  elEu.textContent  = '≈ ' + euro + ' €';
  if (elTot) elTot.innerHTML   = total.toLocaleString('fr-FR') + ' Fc';
});

function copyNumero() {
  navigator.clipboard.writeText('0342070787').then(() => {
    toast('📋 Numéro copié !');
  });
}

/* ═══════════════════════════════════════════
   Photo des t-shirts personnalisés
   → enregistrée dans Firebase, on récupère un lien
═══════════════════════════════════════════ */
const avecDelai = (promesse, ms) => Promise.race([
  promesse,
  new Promise((_, rej) => setTimeout(() => rej(new Error('délai dépassé')), ms)),
]);

async function enregistrerCreation(i) {
  const { db } = await import('./firebase.js');
  const { ref, push, set } = await import('https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js');

  const r = push(ref(db, 'creations_tshirt'));
  await set(r, {
    img: i.hd,
    texte: `${i.nom}${i.couleur ? ' | ' + i.couleur : ''}${i.taille ? ' | ' + i.taille : ''} — Qté: ${i.qte}`,
    date: Date.now(),
  });
    // En test (Live Server), on utilise quand même l'adresse publique pour que le lien marche sur le téléphone
  const local = /^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname);
  const base = local ? SITE_URL : new URL('./', location.href).href;
  return base + 'creation.html?c=' + r.key;
}

/* ═══════════════════════════════════════════
   Confirmation de la commande
   Le panier n'est vidé QUE si l'email est vraiment parti.
   Sinon le client garde son panier et envoie la commande par WhatsApp.
═══════════════════════════════════════════ */
let messageCommande = '';          // texte complet pour WhatsApp
let commandeEnvoyee = false;       // true = l'email est parti
const liensPhotos = new Map();     // photo déjà enregistrée → lien (évite un doublon si on réessaie)

async function confirmerPaiement() {
  const nom     = document.getElementById('client-nom').value.trim();
  const tel     = document.getElementById('client-tel').value.trim();
  const adresse = document.getElementById('client-adresse').value.trim();
  const ref     = document.getElementById('ref-transaction').value.trim();

  if (!nom || !tel || !adresse || !ref) {
    toast('⚠️ Remplis tous les champs avant de confirmer.');
    return;
  }

  const btn = document.getElementById('mv-btn-confirm');
  const htmlBtn = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Envoi en cours...';

  const panier = typeof getPanier === 'function' ? getPanier() : [];
  const total  = parseInt(localStorage.getItem('adshop_total') || '0');
  const euro   = (total / TAUX_MV).toFixed(0);

  // 1) Photos des t-shirts personnalisés → liens
  await Promise.all(panier.map(async i => {
    if (!i.perso || !i.hd || liensPhotos.has(i.hd)) return;
    try {
      liensPhotos.set(i.hd, await avecDelai(enregistrerCreation(i), 20000));
    } catch (e) {
      console.warn('Photo non enregistrée :', e);
    }
  }));

  // 2) Liste des articles (avec le lien de la photo quand il y en a un)
  const lignes = panier.map(i =>
    `• ${i.nom}${i.couleur ? ' | ' + i.couleur : ''}${i.taille ? ' | ' + i.taille : ''} — Qté: ${i.qte} — ${(i.prix * i.qte).toLocaleString('fr-FR')} Fc` +
    (i.perso && liensPhotos.has(i.hd) ? `\n   📷 Photo du t-shirt : ${liensPhotos.get(i.hd)}` : '')
  ).join('\n');

  const params = {
    to_email:    EMAIL_TO,
    client_nom:  nom,
    client_tel:  tel,
    client_adr:  adresse,
    ref_mvola:   ref,
    articles:    lignes || '(aucun article enregistré)',
    total_fc:    total.toLocaleString('fr-FR') + ' Fc',
    total_euro:  euro + ' €',
    date:        new Date().toLocaleString('fr-FR'),
  };

  messageCommande =
    `Bonjour AD Shop 👋\nVoici ma commande.\n\n` +
    `👤 Nom : ${nom}\n📞 Téléphone : ${tel}\n📍 Ville : ${adresse}\n\n` +
    (lignes ? `🛍️ Articles :\n${lignes}\n\n` : '') +
    `💰 Total payé via Mvola : ${params.total_fc}\n🔖 Référence : ${ref}\n\n` +
    `Merci de confirmer ma livraison !`;

  // 3) Email : on attend de savoir s'il est vraiment parti
  try {
    if (typeof emailjs === 'undefined') throw new Error('EmailJS non chargé');
    emailjs.init(EJS_PUBLIC);
    await avecDelai(emailjs.send(EJS_SERVICE, EJS_TEMPLATE, params), 20000);
    commandeEnvoyee = true;
  } catch (err) {
    console.error('❌ EmailJS:', err);
    commandeEnvoyee = false;
  }

  if (commandeEnvoyee) {
    if (typeof savePanier === 'function') savePanier([]);
    if (typeof updateCartCounter === 'function') updateCartCounter();
    localStorage.removeItem('adshop_total');
  }

  btn.disabled = commandeEnvoyee;    // déjà envoyée : pas de deuxième envoi
  btn.innerHTML = commandeEnvoyee ? '<i class="fa-solid fa-circle-check"></i> Commande envoyée' : htmlBtn;

  afficherResultat({ nom, tel, total, euro, ref });
}

function afficherResultat({ nom, tel, total, euro, ref }) {
  const $ = id => document.getElementById(id);
  const ok = commandeEnvoyee;

  $('mv-modal-box').classList.toggle('echec', !ok);
  $('mv-modal-icone').className = ok ? 'fa-solid fa-circle-check' : 'fa-solid fa-triangle-exclamation';
  $('mv-modal-titre').textContent = ok ? 'Commande confirmée !' : 'Commande pas encore envoyée';
  $('mv-modal-texte').textContent = ok
    ? 'Merci pour votre achat. Nous allons vérifier votre paiement Mvola et vous contacter très bientôt.'
    : 'L\'envoi automatique n\'a pas marché. Si vous avez déjà payé, ne payez pas une deuxième fois : envoyez-nous la commande sur WhatsApp. Votre panier est gardé.';
  $('mv-modal-wa-texte').textContent = ok ? 'Suivre sur WhatsApp' : 'Envoyer sur WhatsApp';
  $('mv-btn-reessayer').hidden = ok;
  $('mv-btn-accueil').hidden = !ok;

  // textContent : pas d'injection HTML avec ce que le client a tapé
  $('mv-modal-detail').textContent =
    `${nom}\n📞 ${tel}\n💰 ${total.toLocaleString('fr-FR')} Fc — ${euro} €\n🔖 Réf: ${ref}`;
  $('mv-modal').classList.add('visible');
}

function reessayer() {
  document.getElementById('mv-modal').classList.remove('visible');
  confirmerPaiement();
}

function ouvrirWhatsApp() {
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(messageCommande)}`, '_blank');
  // si l'email n'est pas parti, on reste sur la page : le client peut recommencer
  if (commandeEnvoyee) window.location.href = 'index.html';
}

function toast(msg) {
  const t = document.getElementById('mv-toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 2800);
}