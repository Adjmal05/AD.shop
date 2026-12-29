/* =============================================
   AD SHOP — produit.js
   ============================================= */

// ══════════════════════════════════════════════
// Catégories : seules celles-ci existent, les autres sont grisées
// 👉 Pour rendre une catégorie disponible, ajoute son fichier ici
// ══════════════════════════════════════════════
const PAGES_DISPONIBLES = [
  'chaussures.html',
  'bracelet.html',
  'produit-cheveux.html',
  'bonnet.html',
  'parfum.html',
  't-shirt.html',
  'sucreries.html',
  'decor_surprise.html',
];

// ── FILTRER LES PRODUITS ──
function filtrerProduits(query) {
  const q = query.trim().toLowerCase();

  document.querySelectorAll('.one2').forEach(card => {
    const nom = card.querySelector('.one2-titre')?.textContent.toLowerCase() || '';
    card.style.display = (q === '' || nom.includes(q)) ? 'flex' : 'none';
  });

  document.querySelectorAll('.one3').forEach(card => {
    const nom = card.querySelector('.one3-titre')?.textContent.toLowerCase() || '';
    card.style.display = (q === '' || nom.includes(q)) ? 'flex' : 'none';
  });

  document.querySelectorAll('.one').forEach(card => {
    const nom = card.querySelector('h2')?.textContent.toLowerCase() || '';
    card.style.display = (q === '' || nom.includes(q)) ? 'flex' : 'none';
  });
}

// ── FLÈCHES CARROUSEL ──
const btnG = document.getElementById('btnGauche');
const btnD = document.getElementById('btnDroite');

if (btnG && btnD) {
  btnG.addEventListener('click', () => {
    document.getElementById('carrousel').scrollBy({ left: -220, behavior: 'smooth' });
  });
  btnD.addEventListener('click', () => {
    document.getElementById('carrousel').scrollBy({ left: 220, behavior: 'smooth' });
  });
}

// ══════════════════════════════════════════════
// BARRE DE CATÉGORIES
// 1) grise les catégories non disponibles
// 2) regroupe les disponibles en premier
// 3) entoure la catégorie de la page en cours
// 4) rend toute la pastille cliquable
// ══════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  const conteneur = document.querySelector('.tout');
  if (!conteneur) return;

  // "Decor_surprise.html" = "decor-surprise.html" = "decorsurprise.html"
  const norm = s => (s || '').toLowerCase().split('?')[0].split('/').pop()
    .replace(/\.html$/, '').replace(/[\s_-]+/g, '');

  const dansProducts = location.pathname.includes('/Products/');
  const prefixe = dansProducts ? '' : 'Products/';
  const pageIndispo = prefixe + 'indiponible.html';

  const items = [...conteneur.querySelectorAll('.poid1')];
  const dispo = [];
  const indispo = [];

  // 1) tri : un cercle est disponible si son LIEN ou son NOM correspond à la liste
  items.forEach(item => {
    const a = item.querySelector('a');
    if (!a) return;

    const cle = norm(a.getAttribute('href'));
    const nom = norm(a.textContent);
    const fichier = PAGES_DISPONIBLES.find(p => norm(p) === cle || norm(p) === nom);

    if (fichier) {
      a.href = prefixe + fichier;            // lien toujours corrigé vers le bon fichier
      dispo.push(item);
    } else {
      item.classList.add('indispo');
      a.href = pageIndispo + '?cat=' + encodeURIComponent(a.textContent.trim());
      indispo.push(item);
    }
  });

  // 2) regroupement : d'abord les disponibles, ensuite les grisées
  [...dispo, ...indispo].forEach(item => conteneur.appendChild(item));

  // 3) la catégorie de la page en cours est entourée
  const pageActuelle = norm(location.pathname);
  dispo.forEach(item => {
    const a = item.querySelector('a');
    if (norm(a.getAttribute('href')) === pageActuelle) item.classList.add('actif');
  });

  // le cercle actif vient se placer au milieu de la barre
  const actif = conteneur.querySelector('.poid1.actif');
  if (actif) {
    conteneur.scrollTo({ left: actif.offsetLeft - (conteneur.clientWidth - actif.offsetWidth) / 2 });
  }

  // 4) clic sur le rond OU sur le nom : le cercle s'entoure, puis la page s'ouvre
  conteneur.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;      // ouverture dans un nouvel onglet
    const item = e.target.closest('.poid1');
    if (!item) return;
    const a = item.querySelector('a');
    const href = a && a.getAttribute('href');
    if (!href || !href.trim()) return;

    e.preventDefault();
    if (!item.classList.contains('indispo')) {
      items.forEach(i => i.classList.remove('actif'));
      item.classList.add('actif');
    }
    setTimeout(() => { window.location.href = a.href; }, 260);
  });
});

// ══════════════════════════════════════════════
// PAGE PRODUITS : tous les produits des catégories
// disponibles, mélangés à chaque visite
// ══════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.getElementById('produits-melanges');
  if (!grid) return; // on n'est pas sur produit.html

  grid.innerHTML = '<p style="text-align:center;padding:30px;color:#2A8CFF;width:100%">Chargement des produits…</p>';

  // ── 1. Lire toutes les pages disponibles ──
  const resultats = await Promise.all(PAGES_DISPONIBLES.map(async page => {
    const url = new URL('Products/' + page, location.href);
    try {
      const res = await fetch(url);
      if (!res.ok) return [];
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');

      return [...doc.querySelectorAll('.one2, .one3')].map(card => {
        const c = document.importNode(card, true);
        c.querySelectorAll('img').forEach(i => {
          i.src = new URL(i.getAttribute('src'), url).href; // ../picture/x.jpg → adresse complète
          i.loading = 'lazy';
        });
        c.querySelectorAll('[onclick]').forEach(e => e.removeAttribute('onclick'));
        return c;
      });
    } catch (e) {
      console.warn('Page ignorée :', page, e);
      return [];
    }
  }));

  const produits = resultats.flat();

  if (!produits.length) {
    grid.innerHTML = '<p style="text-align:center;padding:30px;width:100%">Aucun produit à afficher pour le moment.</p>';
    return;
  }

  // ── 2. Mélange aléatoire (Fisher-Yates) ──
  for (let i = produits.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [produits[i], produits[j]] = [produits[j], produits[i]];
  }

  // ── 3. Affichage ──
  grid.innerHTML = '';
  produits.forEach(p => grid.appendChild(p));

  // ── 4. Bouton Acheter (cartes créées après coup) ──
  grid.addEventListener('click', e => {
    const btn = e.target.closest('.one2-btn, .one3-btn');
    if (!btn) return;
    e.preventDefault();

    const card = btn.closest('.one2, .one3');
    const nom = card.querySelector('.one2-titre, .one3-titre').textContent.trim();
    const prixTxt = card.querySelector('.one2-prix, .one3-prix')?.textContent.replace(/\s/g, '') || '';
    const prix = parseInt((prixTxt.match(/(\d+)/) || [0, 0])[1], 10);
    const img = card.querySelector('img').src;

    let couleur = '';
    let taille = '';
    card.querySelectorAll('select').forEach(sel => {
      if (!sel.value) return;
      if (sel.options[0].textContent.toLowerCase().includes('couleur')) couleur = sel.value;
      else taille = sel.value;
    });

    window.ajouterAuPanier({ nom, prix, img, couleur, taille });
  });
});