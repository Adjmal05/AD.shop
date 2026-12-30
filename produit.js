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
  'parfum.html',
  't-shirt.html',
  'sucreries.html',
  'decor_surprise.html',
];

// ══════════════════════════════════════════════
// Meilleures offres (partie qu'on fait défiler sur produit.html)
// 👉 Mets le nom de l'image du produit, sans .jpg / .webp / .jpeg
//    Le nom, le prix, la couleur et la pointure viennent tout seuls de sa page
// ══════════════════════════════════════════════
const MEILLEURES_OFFRES = [
  'chaussure9', 'parfum13', 'sucrerie75', 'bracelet9', 'skala6',
  't-shirt',
  'chaussure3', 'parfum32', 'sucrerie2', 'colier1', 'party popper1',
  'chaussure6', 'parfum31', 'sucrerie90', 'bracelet6', 'skala2',
  'chaussure2', 'parfum15', 'sucrerie105', 'Bracelet2', 'confetti canon1',
  'chaussure5', 'parfum27', 'sucrerie67', 'skala3',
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
  // avance de tous les produits visibles, sauf un pour garder un repère
  const defiler = sens => {
    const c = document.getElementById('carrousel');
    const pas = (c.firstElementChild?.offsetWidth || 200) + 10;
    c.scrollBy({ left: sens * Math.max(pas, Math.floor(c.clientWidth / pas - 1) * pas), behavior: 'smooth' });
  };
  btnG.addEventListener('click', () => {
    defiler(-1);
  });
  btnD.addEventListener('click', () => {
    defiler(1);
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

  remplirMeilleuresOffres(produits);

  // ── 2. Mélange aléatoire (Fisher-Yates) ──
  for (let i = produits.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [produits[i], produits[j]] = [produits[j], produits[i]];
  }

  // ── 3. Affichage ──
  grid.innerHTML = '';
  produits.forEach(p => grid.appendChild(p));

  // ── 4. Bouton Acheter (cartes créées après coup) ──
  grid.addEventListener('click', acheterCarte);
});

function acheterCarte(e) {
  const btn = e.target.closest('.one2-btn, .one3-btn');
  if (!btn || btn.dataset.lien) return;
  e.preventDefault();

  const card = btn.closest('.one2, .one3');
  if (!window.verifierChoix(card)) return;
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
}

// ── Remplit « Meilleures offres » avec des copies des vraies cartes produits ──
function remplirMeilleuresOffres(produits) {
  const zone = document.getElementById('carrousel');
  if (!zone) return;

  const nomImage = card => decodeURIComponent(card.querySelector('img')?.src || '')
    .split('/').pop().replace(/\.[^.]+$/, '');
  const parNom = new Map(produits.map(p => [nomImage(p), p]));

  MEILLEURES_OFFRES.forEach(nom => {
    if (nom === 't-shirt') { zone.appendChild(carteTshirt()); return; }
    const modele = parNom.get(nom);
    if (!modele) { console.warn('Meilleures offres : produit introuvable :', nom); return; }
    zone.appendChild(modele.cloneNode(true));
  });
  zone.addEventListener('click', acheterCarte);
}

// Le t-shirt n'a pas de carte produit : le bouton ouvre la page de personnalisation
function carteTshirt() {
  const card = document.createElement('div');
  card.className = 'one2';
  card.innerHTML = `
    <img src="./picture/t-shirt.jpg" alt="T-shirt personnalisé" loading="lazy" />
    <div class="one2-info">
      <h2 class="one2-titre">T-shirt personnalisé</h2>
      <h2 class="one2-prix">Dès 3000 Fc / 6€</h2>
      <a class="one2-btn" data-lien="1" href="Products/t-shirt.html">Personnaliser</a>
    </div>`;
  return card;
}


// ══════════════════════════════════════════════
// CARTES "ÂGE" : boutons − et +, saisie, prix selon le nombre de chiffres
// 1 chiffre = prix de base | chaque chiffre en plus = + prix-plus
// ══════════════════════════════════════════════
const TAUX_EURO_AGE = 500;   // 500 Fc = 1 €

const lireAge = box =>
  parseInt(box.querySelector('.age-nb').value, 10) || Number(box.dataset.min || 1);

function majAge(box, n, garderSaisie) {
  const min = Number(box.dataset.min || 1);
  const chiffresMax = Number(box.dataset.chiffres || 5);
  const max = Math.pow(10, chiffresMax) - 1;                 // 5 chiffres → 99999
  n = Math.min(max, Math.max(min, Math.floor(n) || min));

  // prix selon le nombre de chiffres de l'âge
  const nbChiffres = String(n).length;
  const base = Number(box.dataset.prixBase || 500);
  const plus = Number(box.dataset.prixPlus || 500);
  const prix = base + (nbChiffres - 1) * plus;

  const unite = n <= 1 ? 'an' : 'ans';
  box.dataset.age = n;
  box.dataset.prix = prix;

  const champ = box.querySelector('.age-nb');
  if (!garderSaisie) champ.value = n;                        // on ne touche pas au champ pendant que le client tape
  champ.style.width = Math.max(2, champ.value.length + 1) + 'ch';
  box.querySelector('.age-unite').textContent = unite;

  // la liste cachée contient l'âge qui part dans le panier ("25 ans")
  const sel = box.querySelector('.age-select');
  if (sel) sel.options[0].value = n + ' ' + unite;

  box.querySelector('.age-moins').disabled = n <= min;
  box.querySelector('.age-plus').disabled = n >= max;

  // prix affiché sur la carte (c'est lui que lit le panier)
  const card = box.closest('.one2, .one3');
  const prixEl = card && card.querySelector('.one2-prix, .one3-prix');
  if (prixEl) prixEl.textContent = prix + ' Fc / ' + Math.round(prix / TAUX_EURO_AGE) + '€';
}

// ── Appui sur + / − : un pas tout de suite, puis ça accélère si on garde le doigt ──
let ageTenir = null;
function ageArreter() {
  if (!ageTenir) return;
  clearTimeout(ageTenir.t);
  clearInterval(ageTenir.i);
  ageTenir = null;
}

document.addEventListener('pointerdown', e => {
  const btn = e.target.closest('.age-btn');
  if (!btn || btn.disabled) return;
  e.preventDefault();

  const box = btn.closest('.age-stepper');
  const signe = btn.classList.contains('age-plus') ? 1 : -1;
  let ticks = 0;
  const pas = () => (ticks < 10 ? 1 : ticks < 20 ? 10 : ticks < 30 ? 100 : 1000);

  ageArreter();
  majAge(box, lireAge(box) + signe);
  ageTenir = {
    t: setTimeout(() => {
      ageTenir.i = setInterval(() => {
        if (btn.disabled) { ageArreter(); return; }
        ticks++;
        majAge(box, lireAge(box) + signe * pas());
      }, 90);
    }, 400),
  };
});
document.addEventListener('pointerup', ageArreter);
document.addEventListener('pointercancel', ageArreter);
window.addEventListener('blur', ageArreter);

// clavier (Entrée / Espace sur le bouton) : souris et doigt sont déjà gérés plus haut
document.addEventListener('click', e => {
  const btn = e.target.closest('.age-btn');
  if (!btn) return;
  e.preventDefault();
  if (e.detail !== 0) return;
  const box = btn.closest('.age-stepper');
  majAge(box, lireAge(box) + (btn.classList.contains('age-plus') ? 1 : -1));
});

// ── Saisie directe de l'âge ──
document.addEventListener('input', e => {
  const champ = e.target;
  if (!champ.classList || !champ.classList.contains('age-nb')) return;
  const box = champ.closest('.age-stepper');
  const chiffresMax = Number(box.dataset.chiffres || 5);
  champ.value = champ.value.replace(/\D/g, '').slice(0, chiffresMax);   // chiffres seulement
  if (champ.value !== '') majAge(box, parseInt(champ.value, 10), true);
});
document.addEventListener('focusin', e => {
  if (e.target.classList && e.target.classList.contains('age-nb')) e.target.select();
});
document.addEventListener('focusout', e => {
  if (e.target.classList && e.target.classList.contains('age-nb')) {
    const box = e.target.closest('.age-stepper');
    majAge(box, lireAge(box));                                          // remet le champ propre
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('age-nb')) {
    e.preventDefault();
    e.target.blur();
  }
});

// ── Juste avant "Acheter" : l'âge et le prix affichés sont bien ceux envoyés ──
document.addEventListener('click', e => {
  const btn = e.target.closest('.one2-btn, .one3-btn');
  if (!btn) return;
  const card = btn.closest('.one2, .one3');
  if (card) card.querySelectorAll('.age-stepper').forEach(b => majAge(b, lireAge(b)));
}, true);

// ── Affichage au chargement de la page ──
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.age-stepper').forEach(b => majAge(b, lireAge(b)));
});