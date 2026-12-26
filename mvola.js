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
═══════════════════════════════════════════ */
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
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Envoi en cours...';

  const panier = typeof getPanier === 'function' ? getPanier() : [];
  const total  = parseInt(localStorage.getItem('adshop_total') || '0');
  const euro   = (total / TAUX_MV).toFixed(0);

  // 1) Photos des t-shirts personnalisés → liens
  const liens = {};
  await Promise.all(panier.map(async (i, k) => {
    if (i.perso && i.hd) {
      try {
        liens[k] = await avecDelai(enregistrerCreation(i), 20000);
      } catch (e) {
        console.warn('Photo non enregistrée :', e);
      }
    }
  }));

  // 2) Liste des articles (avec le lien de la photo quand il y en a un)
  const lignes = panier.map((i, k) =>
    `• ${i.nom}${i.couleur ? ' | ' + i.couleur : ''}${i.taille ? ' | ' + i.taille : ''} — Qté: ${i.qte} — ${(i.prix * i.qte).toLocaleString('fr-FR')} Fc` +
    (liens[k] ? `\n   📷 Photo du t-shirt : ${liens[k]}` : '')
  ).join('\n');

  // mémorisé pour le message WhatsApp (le panier est vidé juste après)
  localStorage.setItem('adshop_derniere_commande', lignes);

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

  afficherSucces(nom, tel, total, euro, ref);

  if (typeof emailjs !== 'undefined') {
    emailjs.init(EJS_PUBLIC);
    emailjs.send(EJS_SERVICE, EJS_TEMPLATE, params)
      .then(() => console.log('✅ Email envoyé'))
      .catch(err => console.error('❌ EmailJS:', err));
  }

  if (typeof savePanier === 'function') savePanier([]);
  localStorage.removeItem('adshop_total');
}

function afficherSucces(nom, tel, total, euro, ref) {
  const el = document.getElementById('mv-modal-detail');
  if (el) {
    el.innerHTML =
      `<strong>${nom}</strong><br>` +
      `📞 ${tel}<br>` +
      `💰 ${total.toLocaleString('fr-FR')} Fc — ${euro} €<br>` +
      `🔖 Réf: ${ref}`;
  }
  document.getElementById('mv-modal').classList.add('visible');
}

function ouvrirWhatsApp() {
  const articles = localStorage.getItem('adshop_derniere_commande') || '';
  const msg = encodeURIComponent(
    `Bonjour AD Shop 👋\nJe viens de confirmer ma commande.\n\n` +
    (articles ? `🛍️ Articles :\n${articles}\n\n` : '') +
    `💰 Payé via Mvola\nMerci de confirmer ma livraison !`
  );
  window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, '_blank');
  localStorage.removeItem('adshop_derniere_commande');
  window.location.href = 'index.html';
}

function toast(msg) {
  const t = document.getElementById('mv-toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 2800);
}