/* =============================================
   AD SHOP — produit.js
   ============================================= */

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

// ── PHOTOS RONDES CLIQUABLES (même lien que le nom) ──
document.querySelectorAll('.poid1').forEach(item => {
  const lien = item.querySelector('a');
  const img = item.querySelector('img');
  if (!lien || !img) return;

  img.addEventListener('click', () => {
    const href = lien.getAttribute('href');
    if (href && href.trim() !== '') {
      window.location.href = href;
    }
  });
});




// ── Catégories : seules celles-ci existent, les autres sont grisées ──
const PAGES_DISPONIBLES = [
  'chaussures.html',
  'bracelet.html',
  'produit-cheveux.html',
  'bonnet.html',
  'parfum.html',
  't-shirt.html',
];

document.addEventListener('DOMContentLoaded', () => {
const pageIndispo = location.pathname.includes('/Products/')
  ? 'indiponible.html'
  : 'Products/indiponible.html';
  const conteneur = document.querySelector('.tout');
  if (!conteneur) return;

  const items = [...conteneur.querySelectorAll('.poid1')];
  const dispo = [];
  const indispo = [];

  items.forEach(item => {
    const a = item.querySelector('a');
    if (!a) return;
    const page = a.getAttribute('href').split('/').pop();

    if (PAGES_DISPONIBLES.includes(page)) {
      dispo.push(item);
    } else {
      item.classList.add('indispo');
      a.href = pageIndispo + '?cat=' + encodeURIComponent(a.textContent.trim());
      indispo.push(item);
    }
  });

  // Regroupement : d'abord les disponibles, ensuite les grisées
  [...dispo, ...indispo].forEach(item => conteneur.appendChild(item));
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