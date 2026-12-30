/* ═══════════════════════════════════════════
   AD SHOP — recherche.js
   Lecture automatique des produits depuis
   les pages HTML existantes
═══════════════════════════════════════════ */

// ── Pages à scanner pour trouver les produits ──
// 👉 Nouvelle catégorie : ajoute sa page ici (et dans PAGES_DISPONIBLES de produit.js)
const PAGES_A_SCANNER = [
  { url: 'Products/chaussures.html',      categorie: 'Chaussures' },
  { url: 'Products/parfum.html',          categorie: 'Parfums' },
  { url: 'Products/bracelet.html',        categorie: 'Chaînes & bracelets' },
  { url: 'Products/produit-cheveux.html', categorie: 'Produits cheveux' },
  { url: 'Products/sucreries.html',       categorie: 'Sucreries' },
  { url: 'Products/decor_surprise.html',  categorie: 'Déco & surprises' },
];

// Le t-shirt se crée sur sa propre page : il n'a pas de carte produit à lire
const PRODUITS_FIXES = [
  {
    nom: 'T-shirt personnalisé',
    prix: 'Prix selon ta création',
    img: 'picture/t-shirt.jpg',
    categorie: 'T-shirts',
    lien: 'Products/t-shirt.html',
  },
];

// Les noms contiennent des " et des & : à protéger avant de les mettre dans du HTML
const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let tousLesProduits = [];
let query = '';

// ══════════════════════════════
//  CHARGEMENT DES PRODUITS
// ══════════════════════════════
async function chargerProduits() {
  const loading = document.getElementById('rech-loading');
  const grid    = document.getElementById('rech-grid');

  loading.style.display = 'flex';
  grid.innerHTML = '';
  tousLesProduits = [];

  // toutes les pages sont lues en même temps, l'ordre des catégories est gardé
  const parPage = await Promise.all(PAGES_A_SCANNER.map(async page => {
    const trouves = [];
    try {
      const res  = await fetch(page.url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const text = await res.text();
      const doc  = new DOMParser().parseFromString(text, 'text/html');

      // Récupère toutes les cartes .one2 et .one3
      doc.querySelectorAll('.one2, .one3').forEach(card => {

        // Nom
        const nomEl =
          card.querySelector('.one2-titre') ||
          card.querySelector('.one3-titre') ||
          card.querySelector('h2');
        const nom = nomEl ? nomEl.textContent.trim() : null;
        if (!nom) return;

        // Prix
        const prixEl =
          card.querySelector('.one2-prix') ||
          card.querySelector('.one3-prix') ||
          card.querySelectorAll('h2')[1];
        const prix = prixEl ? prixEl.textContent.trim() : '';

        // Image
        const imgEl = card.querySelector('img');
        let img = imgEl ? imgEl.getAttribute('src') : '';
        // Corrige les chemins relatifs
        if (img && !img.startsWith('http') && !img.startsWith('/')) {
          const base = page.url.substring(0, page.url.lastIndexOf('/') + 1);
          img = base + img;
        }

        trouves.push({
          nom,
          prix,
          img,
          categorie: page.categorie,
          lien: page.url,
        });
      });

    } catch (err) {
      console.warn(`Impossible de charger ${page.url}:`, err);
    }
    return trouves;
  }));

  tousLesProduits = [...parPage.flat(), ...PRODUITS_FIXES];
  loading.style.display = 'none';
  rechercher(document.getElementById('searchInput').value); // garde ce que le client a déjà tapé
}

// ══════════════════════════════
//  AFFICHAGE
// ══════════════════════════════
function afficherProduits(produits) {
  const grid  = document.getElementById('rech-grid');
  const empty = document.getElementById('rech-empty');

  grid.innerHTML = '';

  if (produits.length === 0) {
    empty.style.display = 'flex';
    return;
  }
  empty.style.display = 'none';

  produits.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'rech-card';
    card.style.animationDelay = `${i * 0.04}s`;

    const safe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // split avec parenthèses : un morceau sur deux est le mot cherché
    const nomHighlight = query
      ? p.nom.split(new RegExp(`(${safe})`, 'gi')).map((m, k) => k % 2 ? `<mark>${esc(m)}</mark>` : esc(m)).join('')
      : esc(p.nom);

    card.innerHTML = `
      <img
        loading="lazy"
        src="${esc(p.img) || 'https://placehold.co/200x160/eaeaf9/1a6fc4?text=AD+Shop'}"
        alt="${esc(p.nom)}"
        onerror="this.src='https://placehold.co/200x160/eaeaf9/1a6fc4?text=AD+Shop'"
      />
      <div class="rech-card-info">
        <div class="rech-card-cat">${esc(p.categorie)}</div>
        <div class="rech-card-nom">${nomHighlight}</div>
        <div class="rech-card-prix">${esc(p.prix)}</div>
      </div>
      <a href="${p.lien}" class="rech-card-btn">
        <i class="fa-solid fa-eye"></i> Voir le produit
      </a>
    `;

    grid.appendChild(card);
  });
}

// ══════════════════════════════
//  RECHERCHE
// ══════════════════════════════
function rechercher(q) {
  query = q.trim().toLowerCase();

  if (!query) {
    afficherProduits(tousLesProduits);
    updateCount(tousLesProduits.length, '');
    return;
  }

  const resultats = tousLesProduits.filter(p =>
    p.nom.toLowerCase().includes(query) ||
    p.categorie.toLowerCase().includes(query)
  );

  afficherProduits(resultats);
  updateCount(resultats.length, query);
}

function updateCount(nb, q) {
  const el = document.getElementById('rech-count');
  if (!el) return;
  if (!q) {
    el.textContent = `${nb} produit${nb !== 1 ? 's' : ''} disponible${nb !== 1 ? 's' : ''}`;
  } else {
    el.textContent = `${nb} résultat${nb !== 1 ? 's' : ''} pour "${q}"`;
  }
}

// ══════════════════════════════
//  ÉVÉNEMENTS
// ══════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  chargerProduits();

  const input   = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearBtn');

  input.addEventListener('input', () => {
    const val = input.value;
    clearBtn.style.display = val ? 'block' : 'none';
    rechercher(val);
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.style.display = 'none';
    input.focus();
    rechercher('');
  });

  // Recherche depuis l'URL (ex: recherche.html?q=nike)
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  if (q) {
    input.value = q;
    clearBtn.style.display = 'block';
    // chargerProduits() lance cette recherche dès que les produits sont là
  }
});