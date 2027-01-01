/* =============================================
   AD SHOP — t-shirt.js (t-shirt personnalisable)
   👉 Tu modifies UNIQUEMENT la partie CONFIG
   ============================================= */

const TSHIRT_CONFIG = {
  prixVierge: 3000,                       // prix du t-shirt sans motif (Fc)
  tailles: ['S', 'M', 'L', 'XL', 'XXL'],
  maxMotifs: 8,                           // nombre maximum de motifs + textes par t-shirt

  // UNE photo par couleur : devant à gauche + derrière à droite, même cadrage pour toutes
  couleurs: [
    { nom: 'Blanc',          hex: '#ffffff', img: '../picture/tshirt-blanc.jpg' },
    { nom: 'Noir',           hex: '#1b1b1d', img: '../picture/tshirt-noir.jpg' },
    { nom: 'Rouge',          hex: '#e5211e', img: '../picture/tshirt-rouge.jpg' },
    { nom: 'Beige',          hex: '#e3c3a4', img: '../picture/tshirt-beige.jpg' },
    { nom: 'Orange brique',  hex: '#bd4325', img: '../picture/tshirt-brique.jpg' },
    { nom: 'Jaune',          hex: '#fdb409', img: '../picture/tshirt-jaune.jpg' },
    { nom: 'Vert citron',    hex: '#8fd63c', img: '../picture/tshirt-citron.jpg' },
    { nom: 'Vert émeraude',  hex: '#17a868', img: '../picture/tshirt-emeraude.jpg' },
    { nom: 'Vert foncé',     hex: '#16504a', img: '../picture/tshirt-vert-fonce.jpg' },
    { nom: 'Turquoise',      hex: '#1a90ae', img: '../picture/tshirt-turquoise.jpg' },
    { nom: 'Bleu azur',      hex: '#1590f6', img: '../picture/tshirt-azur.jpg' },
    { nom: 'Bleu roi',       hex: '#0a62cc', img: '../picture/tshirt-bleu-roi.jpg' },
    { nom: 'Prune',          hex: '#7d3457', img: '../picture/tshirt-prune.jpg' },
    { nom: 'Bordeaux',       hex: '#93202a', img: '../picture/tshirt-bordeaux.jpg' },
    { nom: 'Framboise',      hex: '#e01f55', img: '../picture/tshirt-framboise.jpg' },
    { nom: 'Rose',           hex: '#f28d8d', img: '../picture/tshirt-rose.jpg' },
  ],

  // fond: 'transparent' = PNG sans fond | 'blanc' = le fond blanc est retiré automatiquement
  designs: [
    { id: 'DTF01', nom: 'Nike', img: '../picture/dtf1.png', prix: 1000, fond: 'blanc' },
    { id: 'DTF02', nom: 'Dream Mode', img: '../picture/dtf2.png', prix: 1000, fond: 'transparent' },
    { id: 'DTF03', nom: 'Just Do It', img: '../picture/dtf3.png', prix: 1000, fond: 'transparent' },
    { id: 'DTF04', nom: 'Lucky Bear',           img: '../picture/dtf-lucky-bear.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF05', nom: 'Don’t give up',        img: '../picture/dtf-dont-give-up.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF06', nom: 'Good Time',            img: '../picture/dtf-good-time.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF07', nom: 'No Stress',            img: '../picture/dtf-panda-chill.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF08', nom: 'Night Drive',          img: '../picture/dtf-night-drive.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF09', nom: 'Hustle',               img: '../picture/dtf-cagoule-hustle.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF10', nom: 'Never underestimate',  img: '../picture/dtf-never-under.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF11', nom: 'Big Boss',             img: '../picture/dtf-big-boss.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF12', nom: 'Toxic',                img: '../picture/dtf-toxic.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF13', nom: 'No Sleep',             img: '../picture/dtf-regard.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF14', nom: 'Stay Wild',            img: '../picture/dtf-wild-wolf.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF15', nom: 'Trust Nobody',         img: '../picture/dtf-trust-nobody.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF16', nom: 'Black Queen',          img: '../picture/dtf-black-queen.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF17', nom: 'Crazy Life',           img: '../picture/dtf-crazy-life.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF18', nom: 'Don’t worry',          img: '../picture/dtf-ours-griffonne.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF19', nom: 'Feel the beat',        img: '../picture/dtf-dj-skull.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF20', nom: 'No Love',              img: '../picture/dtf-no-love.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF21', nom: 'Born to rock',         img: '../picture/dtf-rock-star.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF22', nom: 'Street Kid',           img: '../picture/dtf-street-kid.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF23', nom: 'Drift King',           img: '../picture/dtf-drift-king.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF24', nom: 'Cold Blood',           img: '../picture/dtf-cold-blood.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF25', nom: 'Stay Weird',           img: '../picture/dtf-stay-weird.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF26', nom: 'Ball Hard',            img: '../picture/dtf-street-ball.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF27', nom: 'Hip Hop',              img: '../picture/dtf-zombie-hiphop.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF28', nom: 'Let’s roll',           img: '../picture/dtf-lets-roll.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF29', nom: 'Overthinking',         img: '../picture/dtf-overthinking.webp', prix: 1000, fond: 'transparent' },
    { id: 'DTF30', nom: 'Bad Cookie',           img: '../picture/dtf-bad-cookie.webp', prix: 1000, fond: 'transparent' },
  ],

  // ── NOM / TEXTE ──
  prixTexte: 1500,         // prix d'un texte (Fc)
  maxCaracteres: 20,

  // 'css' = nom exact de la police Google (chargée dans le <head> de t-shirt.html)
  polices: [
    { nom: 'Cursive',      css: 'Pacifico' },
    { nom: 'Rétro',        css: 'Lobster' },
    { nom: 'Calligraphie', css: 'Great Vibes' },
    { nom: 'Sport',        css: 'Bebas Neue' },
    { nom: 'Impact',       css: 'Anton' },
    { nom: 'Marqueur',     css: 'Permanent Marker' },
    { nom: 'Comics',       css: 'Bangers' },
    { nom: 'Élégant',      css: 'Cinzel', poids: 700 },
  ],

  couleursTexte: [
    { nom: 'Blanc',  hex: '#ffffff' },
    { nom: 'Noir',   hex: '#111111' },
    { nom: 'Rouge',  hex: '#D62828' },
    { nom: 'Bleu',   hex: '#2A8CFF' },
    { nom: 'Jaune',  hex: '#FFD400' },
    { nom: 'Or',     hex: '#D4AF37' },
    { nom: 'Argent', hex: '#C0C0C0' },
    { nom: 'Rose',   hex: '#FF4FA3' },
    { nom: 'Vert',   hex: '#1FB84A' },
    { nom: 'Orange', hex: '#FF7A00' },
  ],

  contours: [
    { nom: 'Aucun', hex: '' },
    { nom: 'Noir',  hex: '#111111' },
    { nom: 'Blanc', hex: '#ffffff' },
    { nom: 'Rouge', hex: '#D62828' },
    { nom: 'Bleu',  hex: '#2A8CFF' },
  ],

  // Zones d'impression (en fraction de la photo, réglées pour les photos tshirt-….jpg)
  // x0/x1/y0/y1 = limites où le motif peut aller | cx/cy = position de départ
  zones: {
    devant:   { x0: 0.14, x1: 0.36, y0: 0.22, y1: 0.88, cx: 0.250, cy: 0.44 },
    derriere: { x0: 0.64, x1: 0.86, y0: 0.15, y1: 0.88, cx: 0.750, cy: 0.40 },
  },

  largeurDepart: 0.15,   // largeur d'un motif au départ (15 % de la photo)
  seuilBas: 215,         // retrait du fond blanc
  seuilHaut: 245,
};

document.addEventListener('DOMContentLoaded', async () => {
  const C = TSHIRT_CONFIG;
  const TAUX_EUR = 500;
  const $ = id => document.getElementById(id);

  const card = $('tp-card');
  if (!card) return;

  const viewport = $('tp-viewport');
  const stage = $('tp-stage');
  const shirt = $('tp-shirt');
  const msg = $('tp-msg');
  $('tp-max').textContent = C.maxMotifs;

  const etat = { couleur: 0, vue: 'both', taille: '', calques: [], sel: null };
  const txt = { police: 0, couleur: 0 };
  let uid = 0;
  let designs = [];
  const elements = new Map();     // uid → <img> du motif
  let drag = null;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const coteDe = l => (l.cx < 0.5 ? 'devant' : 'derriere');
  const nomCote = c => (c === 'devant' ? 'devant' : 'derrière');
  const esc = s => String(s).replace(/[&<>"']/g, ch =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // ══════════════════════════════
  // Chargement + retrait du fond blanc
  // ══════════════════════════════
  const charger = src => new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });

  async function preparer(d) {
    const img = await charger(d.img);
    const base = { ...d, img, ratio: img.naturalHeight / img.naturalWidth, canvas: null, url: img.src };
    if (d.fond === 'transparent') return base;   // déjà sans fond : rien à retirer, la page s'ouvre plus vite

    try {
      const k = Math.min(1, 700 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k);
      c.height = Math.round(img.naturalHeight * k);
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, c.width, c.height);

      const data = ctx.getImageData(0, 0, c.width, c.height);
      const p = data.data;
      for (let i = 0; i < p.length; i += 4) {
        const m = Math.min(p[i], p[i + 1], p[i + 2]);
        if (m >= C.seuilHaut) p[i + 3] = 0;
        else if (m > C.seuilBas) {
          p[i + 3] = Math.round(p[i + 3] * (C.seuilHaut - m) / (C.seuilHaut - C.seuilBas));
        }
      }
      ctx.putImageData(data, 0, 0);
      base.canvas = c;
      base.url = c.toDataURL('image/png');
    } catch (e) {
      console.warn('Fond non retiré (ouvre le site avec Live Server) :', d.nom, e);
    }
    return base;
  }

  // ══════════════════════════════
  // Carrousel : glisser (doigt / souris) + flèches
  // ══════════════════════════════
  function carrousel(box) {
    const wrap = document.createElement('div');
    wrap.className = 'tp-car';
    box.parentNode.insertBefore(wrap, box);

    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'tp-car-btn tp-car-prev';
    prev.setAttribute('aria-label', 'Précédent');
    prev.textContent = '‹';

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'tp-car-btn tp-car-next';
    next.setAttribute('aria-label', 'Suivant');
    next.textContent = '›';

    wrap.append(prev, box, next);

    const maj = () => {
      wrap.classList.toggle('fade-l', box.scrollLeft > 4);
      wrap.classList.toggle('fade-r', box.scrollLeft + box.clientWidth < box.scrollWidth - 4);
    };
    box.addEventListener('scroll', maj, { passive: true });
    window.addEventListener('resize', maj);
    new MutationObserver(maj).observe(box, { childList: true });
    if (window.ResizeObserver) new ResizeObserver(maj).observe(box);
    maj();

    const pas = () => box.clientWidth * 0.8;
    prev.addEventListener('click', () => box.scrollBy({ left: -pas(), behavior: 'smooth' }));
    next.addEventListener('click', () => box.scrollBy({ left: pas(), behavior: 'smooth' }));

    // glisser à la souris (le doigt sur téléphone défile déjà tout seul)
    let down = false, moved = false, startX = 0, startScroll = 0;
    box.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false;
      startX = e.clientX;
      startScroll = box.scrollLeft;
    });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { moved = true; box.classList.add('drag'); }
      if (moved) box.scrollLeft = startScroll - dx;
    });
    window.addEventListener('pointerup', () => {
      down = false;
      box.classList.remove('drag');
    });
    // un glissé ne doit pas compter comme un clic sur un élément
    box.addEventListener('click', e => {
      if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; }
    }, true);
  }

  // met l'élément choisi au centre de la rangée
  function centrer(box, el) {
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }

  // ══════════════════════════════
  // Interface : tailles, couleurs, vues
  // ══════════════════════════════
  const selTaille = $('tp-taille');
  selTaille.innerHTML = '<option value="">— Choisir la taille —</option>' +
    C.tailles.map(t => `<option value="${t}">${t}</option>`).join('');
  selTaille.addEventListener('change', e => { etat.taille = e.target.value; msg.textContent = ''; });

  function construireCouleurs() {
    const box = $('tp-couleurs');
    box.innerHTML = '';
    C.couleurs.forEach((c, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tp-sw' + (i === etat.couleur ? ' active' : '');
      b.style.background = c.hex;
      b.title = c.nom;
      b.addEventListener('click', () => {
        etat.couleur = i;
        box.querySelectorAll('.tp-sw').forEach((x, k) => x.classList.toggle('active', k === i));
        centrer(box, b);
        majPhoto();
        majResume();
      });
      box.appendChild(b);
    });
  }

  function majPhoto() {
    const c = C.couleurs[etat.couleur];
    shirt.src = c.img;
    $('tp-couleur-nom').textContent = c.nom;
  }
  shirt.addEventListener('load', majVue);

  // Vue : les deux / devant (zoom) / derrière (zoom)
  function majVue() {
    const nw = shirt.naturalWidth || 1199;
    const nh = shirt.naturalHeight || 654;
    if (etat.vue === 'both') {
      viewport.style.aspectRatio = `${nw} / ${nh}`;
      stage.style.transform = 'none';
    } else {
      viewport.style.aspectRatio = `${nw / 2} / ${nh}`;
      stage.style.transform = etat.vue === 'devant'
        ? 'scale(2)'
        : 'scale(2) translateX(-50%)';
    }
    $('tp-vues').querySelectorAll('.tp-vue').forEach(b =>
      b.classList.toggle('active', b.dataset.vue === etat.vue));
  }
  $('tp-vues').addEventListener('click', e => {
    const b = e.target.closest('.tp-vue');
    if (!b) return;
    etat.vue = b.dataset.vue;
    majVue();
  });

  // ══════════════════════════════
  // Bibliothèque de motifs
  // ══════════════════════════════
  function construireDesigns() {
    const box = $('tp-designs');
    box.innerHTML = '';
    designs.forEach(d => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tp-dz';
      b.title = 'Ajouter : ' + d.nom;
      b.innerHTML = `<img src="${d.img.src}" alt="${esc(d.nom)}" draggable="false" /><small>+${d.prix.toLocaleString('fr-FR')} Fc</small>`;
      b.addEventListener('click', () => ajouter(d));
      box.appendChild(b);
    });
    if (!designs.length) box.innerHTML = '<p class="tp-loading">Aucun motif disponible pour le moment.</p>';
  }

  function ajouter(d) {
    if (etat.calques.length >= C.maxMotifs) {
      msg.textContent = `Maximum ${C.maxMotifs} motifs par t-shirt.`;
      return;
    }
    msg.textContent = '';
    const cote = etat.vue === 'derriere' ? 'derriere' : 'devant';
    const z = C.zones[cote];
    const n = etat.calques.filter(l => coteDe(l) === cote).length;   // petit décalage pour ne pas tout empiler
    const w = d.estTexte
      ? clamp(0.06 + d.texte.length * 0.012, 0.10, 0.22)             // un long texte démarre plus large
      : C.largeurDepart;
    const l = {
      uid: ++uid,
      design: d,
      cx: clamp(z.cx + [0, 0.03, -0.03][n % 3], z.x0, z.x1),
      cy: clamp(z.cy + (n % 3) * 0.06, z.y0, z.y1),
      w,
      rot: 0,
    };
    etat.calques.push(l);
    etat.sel = l.uid;
    rendre();
  }

  // ══════════════════════════════
  // NOM / TEXTE : style, couleur, contour
  // ══════════════════════════════
  const texteSaisi = () => $('tp-txt').value.trim();
  const policeT = () => C.polices[txt.police];
  const couleurT = () => C.couleursTexte[txt.couleur];
  const contourT = () => C.contours.find(c => c.hex === $('tp-txt-contour').value) || C.contours[0];

  $('tp-txt').maxLength = C.maxCaracteres;
  $('tp-prix-texte').textContent = C.prixTexte.toLocaleString('fr-FR');
  $('tp-txt-contour').innerHTML = C.contours.map(c => `<option value="${c.hex}">${c.nom}</option>`).join('');

  function construireStyles() {
    const box = $('tp-fonts');
    box.innerHTML = '';
    C.polices.forEach((p, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tp-dz tp-font' + (i === txt.police ? ' active' : '');
      b.title = p.nom;
      b.innerHTML =
        `<span class="tp-font-txt" style="font-family:'${p.css}'${p.poids ? ';font-weight:' + p.poids : ''}"></span>` +
        `<small>${p.nom}</small>`;
      b.addEventListener('click', () => {
        txt.police = i;
        box.querySelectorAll('.tp-font').forEach((x, k) => x.classList.toggle('active', k === i));
        centrer(box, b);
      });
      box.appendChild(b);
    });
    majStyles();
  }

  // le texte tapé s'affiche dans chaque style, avec la couleur et le contour choisis
  function majStyles() {
    const t = texteSaisi() || 'Ton nom';
    const col = couleurT().hex;
    const ct = contourT().hex;
    $('tp-fonts').querySelectorAll('.tp-font-txt').forEach(s => {
      s.textContent = t;
      s.style.color = col;
      s.style.webkitTextStroke = ct ? '1.5px ' + ct : '0';
    });
  }

  function construireCouleursTexte() {
    const box = $('tp-txt-couleurs');
    box.innerHTML = '';
    $('tp-txt-couleur-nom').textContent = couleurT().nom;
    C.couleursTexte.forEach((c, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tp-sw' + (i === txt.couleur ? ' active' : '');
      b.style.background = c.hex;
      b.title = c.nom;
      b.addEventListener('click', () => {
        txt.couleur = i;
        box.querySelectorAll('.tp-sw').forEach((x, k) => x.classList.toggle('active', k === i));
        $('tp-txt-couleur-nom').textContent = c.nom;
        majStyles();
      });
      box.appendChild(b);
    });
  }

  $('tp-txt').addEventListener('input', majStyles);
  $('tp-txt-contour').addEventListener('change', majStyles);

  // dessine le texte en image transparente → se comporte ensuite comme un DTF
  async function creerTexte(texte, p, couleur, contour) {
    const poids = p.poids || 400;
    try { await document.fonts.load(`${poids} 100px "${p.css}"`, texte); } catch (e) { /* police de secours */ }

    const mesure = document.createElement('canvas').getContext('2d');
    mesure.font = `${poids} 100px "${p.css}", cursive`;
    const w100 = mesure.measureText(texte).width || 1;
    const taille = Math.min(180, Math.round(1400 / w100 * 100));
    const font = `${poids} ${taille}px "${p.css}", cursive`;
    const trait = contour.hex ? Math.round(taille * 0.09) : 0;
    const pad = Math.round(taille * 0.18) + trait;

    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    ctx.font = font;
    const m = ctx.measureText(texte);
    const gauche = m.actualBoundingBoxLeft || 0;
    const droite = m.actualBoundingBoxRight || m.width;
    const haut = m.actualBoundingBoxAscent || taille * 0.8;
    const bas = m.actualBoundingBoxDescent || taille * 0.25;

    c.width = Math.ceil(gauche + droite + pad * 2);
    c.height = Math.ceil(haut + bas + pad * 2);
    ctx.font = font;                 // redimensionner réinitialise le contexte
    ctx.textBaseline = 'alphabetic';
    ctx.lineJoin = 'round';

    const x = pad + gauche;
    const y = pad + haut;
    if (trait) {
      ctx.lineWidth = trait * 2;
      ctx.strokeStyle = contour.hex;
      ctx.strokeText(texte, x, y);
    }
    ctx.fillStyle = couleur.hex;
    ctx.fillText(texte, x, y);

    return {
      id: 'TXT',
      estTexte: true,
      texte,
      police: p.nom,
      couleurNom: couleur.nom,
      contourNom: contour.hex ? contour.nom : '',
      nom: `Texte « ${texte} »`,
      prix: C.prixTexte,
      img: c,
      canvas: c,
      url: c.toDataURL('image/png'),
      ratio: c.height / c.width,
    };
  }

  async function ajouterTexte() {
    const t = texteSaisi();
    if (!t) {
      msg.textContent = '✍️ Écris d’abord ton nom ou ton texte.';
      $('tp-txt').focus();
      return;
    }
    if (etat.calques.length >= C.maxMotifs) {
      msg.textContent = `Maximum ${C.maxMotifs} motifs par t-shirt.`;
      return;
    }
    msg.textContent = '';
    const d = await creerTexte(t, policeT(), couleurT(), contourT());
    ajouter(d);
  }
  $('tp-txt-add').addEventListener('click', ajouterTexte);
  $('tp-txt').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ajouterTexte(); } });

  // ══════════════════════════════
  // Affichage des motifs sur le t-shirt
  // ══════════════════════════════
  function placer(l, el) {
    el.style.width = (l.w * 100) + '%';
    el.style.left = (l.cx * 100) + '%';
    el.style.top = (l.cy * 100) + '%';
    el.style.transform = `translate(-50%, -50%) rotate(${l.rot}deg)`;
    el.classList.toggle('sel', l.uid === etat.sel);
  }

  function creerElement(l) {
    const el = document.createElement('img');
    el.className = 'tp-dtf';
    el.src = l.design.url;
    el.alt = l.design.nom;
    el.draggable = false;

    el.addEventListener('pointerdown', e => {
      e.preventDefault();
      drag = l.uid;
      el.setPointerCapture(e.pointerId);
      if (etat.sel !== l.uid) { etat.sel = l.uid; majSelection(); }
    });
    el.addEventListener('pointermove', e => {
      if (drag !== l.uid) return;
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const z = C.zones[px < 0.5 ? 'devant' : 'derriere'];   // le motif reste sur le t-shirt visé
      l.cx = clamp(px, z.x0, z.x1);
      l.cy = clamp(py, z.y0, z.y1);
      placer(l, el);
    });
    const fin = () => {
      if (drag === l.uid) { drag = null; majResume(); majListe(); }
    };
    el.addEventListener('pointerup', fin);
    el.addEventListener('pointercancel', fin);
    return el;
  }

  function rendre() {
    // supprime les éléments des motifs retirés
    elements.forEach((el, id) => {
      if (!etat.calques.some(l => l.uid === id)) { el.remove(); elements.delete(id); }
    });
    // crée / met à jour
    etat.calques.forEach(l => {
      let el = elements.get(l.uid);
      if (!el) {
        el = creerElement(l);
        elements.set(l.uid, el);
        stage.appendChild(el);
      }
      placer(l, el);
    });
    majSelection();
    majResume();
    majListe();
  }

  function selection() { return etat.calques.find(l => l.uid === etat.sel) || null; }

  function majSelection() {
    elements.forEach((el, id) => el.classList.toggle('sel', id === etat.sel));
    const l = selection();
    $('tp-edit').hidden = !l;
    if (l) {
      $('tp-sel-nom').textContent = `${l.design.nom} (${nomCote(coteDe(l))})`;
      $('tp-size').value = Math.round(l.w * 100);
      $('tp-rot').value = l.rot;
    }
    document.querySelectorAll('.tp-chip').forEach(c =>
      c.classList.toggle('sel', Number(c.dataset.uid) === etat.sel));
  }

  // Réglages du motif sélectionné
  $('tp-size').addEventListener('input', e => {
    const l = selection(); if (!l) return;
    l.w = e.target.value / 100;
    placer(l, elements.get(l.uid));
  });
  $('tp-rot').addEventListener('input', e => {
    const l = selection(); if (!l) return;
    l.rot = Number(e.target.value);
    placer(l, elements.get(l.uid));
  });
  $('tp-size').addEventListener('change', majResume);
  $('tp-rot').addEventListener('change', majResume);

  $('tp-cote-btn').addEventListener('click', () => {
    const l = selection(); if (!l) return;
    const dev = coteDe(l) === 'devant';
    const de = C.zones[dev ? 'devant' : 'derriere'];
    const vers = C.zones[dev ? 'derriere' : 'devant'];
    l.cx = clamp(l.cx - de.cx + vers.cx, vers.x0, vers.x1);   // même position, autre t-shirt
    l.cy = clamp(l.cy, vers.y0, vers.y1);
    rendre();
  });

  function supprimer(id) {
    etat.calques = etat.calques.filter(l => l.uid !== id);
    if (etat.sel === id) etat.sel = etat.calques.length ? etat.calques[etat.calques.length - 1].uid : null;
    rendre();
  }
  $('tp-del').addEventListener('click', () => { if (etat.sel) supprimer(etat.sel); });
  $('tp-clear').addEventListener('click', () => { etat.calques = []; etat.sel = null; rendre(); });

  // ══════════════════════════════
  // Liste, résumé, prix
  // ══════════════════════════════
  function majListe() {
    const box = $('tp-liste');
    box.innerHTML = '';
    etat.calques.forEach(l => {
      const chip = document.createElement('div');
      chip.className = 'tp-chip' + (l.uid === etat.sel ? ' sel' : '');
      chip.dataset.uid = l.uid;
      chip.innerHTML = `${esc(l.design.nom)} <em>${nomCote(coteDe(l))}</em><i class="fa-solid fa-xmark" title="Supprimer"></i>`;
      chip.addEventListener('click', e => {
        if (e.target.closest('i')) { supprimer(l.uid); return; }
        etat.sel = l.uid;
        majSelection();
      });
      box.appendChild(chip);
    });
    $('tp-bloc-liste').hidden = !etat.calques.length;
    $('tp-compte').textContent = etat.calques.length;
  }

  const prixTotal = () => C.prixVierge + etat.calques.reduce((s, l) => s + l.design.prix, 0);

  // libellé complet d'un motif (pour la commande)
  const libelle = d => d.estTexte
    ? `Texte « ${d.texte} » [${d.police}, ${d.couleurNom}${d.contourNom ? ', contour ' + d.contourNom : ''}]`
    : d.nom;

  function decrire(l) {
    const z = C.zones[coteDe(l)];
    const fx = (l.cx - z.x0) / (z.x1 - z.x0);
    const fy = (l.cy - z.y0) / (z.y1 - z.y0);
    const h = fy < 0.33 ? 'haut' : fy < 0.66 ? 'milieu' : 'bas';
    const g = fx < 0.33 ? 'gauche' : fx < 0.66 ? 'centre' : 'droite';
    const t = l.w < 0.09 ? 'petit' : l.w < 0.17 ? 'moyen' : 'grand';
    return `${libelle(l.design)} (${t}, ${h} ${g}${l.rot ? ', rotation ' + l.rot + '°' : ''})`;
  }

  function texteCommande() {
    const couleur = C.couleurs[etat.couleur].nom;
    const parCote = c => etat.calques.filter(l => coteDe(l) === c).map(decrire);
    const f = parCote('devant'), b = parCote('derriere');
    let t = `T-shirt ${couleur}`;
    if (f.length) t += ` | Devant : ${f.join(' + ')}`;
    if (b.length) t += ` | Derrière : ${b.join(' + ')}`;
    if (!f.length && !b.length) t += ' vierge';
    return t;
  }

  function majResume() {
    const couleur = C.couleurs[etat.couleur].nom;
    const f = etat.calques.filter(l => coteDe(l) === 'devant');
    const b = etat.calques.filter(l => coteDe(l) === 'derriere');
    $('tp-resume').innerHTML =
      `👕 <b>T-shirt ${esc(couleur)}</b>` +
      (!f.length && !b.length ? ' vierge (sans motif)' : '') +
      (f.length ? `<br>⬆️ Devant : ${f.map(l => esc(l.design.nom)).join(', ')}` : '') +
      (b.length ? `<br>⬇️ Derrière : ${b.map(l => esc(l.design.nom)).join(', ')}` : '');
    const p = prixTotal();
    $('tp-prix').textContent = `${p.toLocaleString('fr-FR')} Fc / ${(p / TAUX_EUR).toFixed(0)}€`;
  }

  // ══════════════════════════════
  // Image de la création (les deux t-shirts avec les motifs)
  // largeur 420 = miniature du panier | 900 = image HD envoyée pour la commande
  // ══════════════════════════════
  async function apercu(W, qualite) {
    const couleur = C.couleurs[etat.couleur];
    const sh = await charger(couleur.img);
    const H = Math.round(W * sh.naturalHeight / sh.naturalWidth);
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    ctx.drawImage(sh, 0, 0, W, H);
    etat.calques.forEach(l => {
      const dw = l.w * W;
      const dh = dw * l.design.ratio;
      ctx.save();
      ctx.translate(l.cx * W, l.cy * H);
      ctx.rotate(l.rot * Math.PI / 180);
      ctx.drawImage(l.design.canvas || l.design.img, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
    });
    return c.toDataURL('image/jpeg', qualite);
  }

  // ══════════════════════════════
  // Récap : le client voit sa création
  // ══════════════════════════════
  function afficherRecap(hd) {
    $('tp-recap-img').src = hd;
    $('tp-recap-dl').href = hd;
    $('tp-recap').hidden = false;
  }
  $('tp-recap-close').addEventListener('click', () => { $('tp-recap').hidden = true; });
  $('tp-recap').addEventListener('click', e => {
    if (e.target.id === 'tp-recap') $('tp-recap').hidden = true;
  });

  // ══════════════════════════════
  // Ajouter au panier
  // ══════════════════════════════
  const btnAcheter = $('tp-acheter');
  const htmlBtn = btnAcheter.innerHTML;

  btnAcheter.addEventListener('click', async () => {
    if (!etat.taille) {
      msg.textContent = '👆 Choisis d’abord la taille du t-shirt.';
      selTaille.focus();
      return;
    }
    msg.textContent = '';
    btnAcheter.disabled = true;
    btnAcheter.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Création de l’image…';

    let mini, hd;
    try {
      mini = await apercu(420, 0.72);   // miniature du panier
      hd = await apercu(900, 0.82);     // image envoyée avec la commande
    } catch (e) {
      console.warn('Image non générée', e);
      mini = C.couleurs[etat.couleur].img;
      hd = '';
    }

    window.ajouterAuPanier({
      nom: texteCommande(),
      prix: prixTotal(),
      img: mini,
      couleur: C.couleurs[etat.couleur].nom,
      taille: etat.taille,
      perso: true,   // création sur mesure : jamais fusionnée avec une autre
      hd,            // image HD (envoyée à la confirmation de la commande)
    });

    btnAcheter.disabled = false;
    btnAcheter.innerHTML = htmlBtn;
    if (hd) afficherRecap(hd);
  });

  // ══════════════════════════════
  // Démarrage
  // ══════════════════════════════

  // Onglets : Motifs DTF | Nom / texte
  $('tp-onglets').addEventListener('click', e => {
    const b = e.target.closest('.tp-onglet');
    if (!b) return;
    document.querySelectorAll('.tp-onglet').forEach(x => x.classList.toggle('active', x === b));
    $('tp-panel-dtf').hidden = b.dataset.panel !== 'dtf';
    $('tp-panel-texte').hidden = b.dataset.panel !== 'texte';
    window.dispatchEvent(new Event('resize'));   // remet les flèches du carrousel à jour
  });

  carrousel($('tp-couleurs'));
  carrousel($('tp-designs'));
  carrousel($('tp-fonts'));
  carrousel($('tp-txt-couleurs'));

  construireCouleurs();
  construireStyles();
  construireCouleursTexte();
  majPhoto();
  majVue();
  rendre();

  const prets = await Promise.all(C.designs.map(d => preparer(d).catch(() => null)));
  designs = prets.filter(Boolean);
  construireDesigns();
});