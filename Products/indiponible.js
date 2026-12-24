/* =============================================
   AD SHOP — indisponible.js
   - Affiche le nom de la catégorie (?cat=...)
   - Prépare le message WhatsApp
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const cat = (params.get('cat') || '').trim().replace(/_/g, ' ');

  // ── Titre de la page + titre de l'onglet ──
  const elCat = document.getElementById('ind-cat');
  if (cat) {
    elCat.textContent = cat; // textContent : pas de risque d'injection HTML
    document.title = cat + ' indisponible — AD.Shop';
  }

  // ── Lien WhatsApp avec message prérempli ──
  const wa = document.getElementById('ind-whatsapp');
  if (wa) {
    const produit = cat ? `des produits de la catégorie « ${cat} »` : 'un produit';
    const msg =
      `Bonjour AD Shop 👋\n\n` +
      `Je cherche ${produit} mais ce n'est pas encore disponible sur le site.\n` +
      `Pouvez-vous me le commander ? Je vous envoie la photo.`;
    wa.href = 'https://wa.me/261342070787?text=' + encodeURIComponent(msg);
  }
});