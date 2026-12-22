/* ==========================================================================
   APPLICATION DE LA CONFIGURATION À LA PAGE
   ==========================================================================
   INUTILE de modifier ce fichier pour personnaliser le site :
   il lit simplement SITE_CONFIG (défini dans js/config.js) et l'applique
   à la page. Le mécanisme utilisé :

   - dans index.html, un élément porte un attribut data-config="chemin" ;
   - ce script retrouve la valeur correspondante dans SITE_CONFIG et
     l'écrit dans l'élément.

   Exemple : <h1 data-config="hero.title"></h1> est rempli avec
   SITE_CONFIG.hero.title.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const config = SITE_CONFIG;

  // Petit utilitaire : retrouver une valeur imbriquée comme "hero.title"
  function getValue(path) {
    return path.split(".").reduce((obj, key) => (obj ? obj[key] : undefined), config);
  }

  // 1. Titre et description de l'onglet du navigateur
  document.title = config.siteTitle;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute("content", config.siteDescription);
  }

  // 2. Textes : tous les éléments data-config="..." sont remplis
  document.querySelectorAll("[data-config]").forEach((el) => {
    const value = getValue(el.getAttribute("data-config"));
    if (value !== undefined) el.textContent = value;
  });

  // 3. Liens : tous les éléments data-config-link="..." reçoivent une URL
  document.querySelectorAll("[data-config-link]").forEach((el) => {
    const value = getValue(el.getAttribute("data-config-link"));
    if (value !== undefined) el.setAttribute("href", value);
  });

  // 4. Couleurs : on crée des variables CSS utilisables dans css/style.css
  const root = document.documentElement;
  root.style.setProperty("--color-primary", config.colors.primary);
  root.style.setProperty("--color-primary-dark", config.colors.primaryDark);
  root.style.setProperty("--color-text", config.colors.text);
  root.style.setProperty("--color-background", config.colors.background);

  // 5. Année automatique pour le copyright du pied de page
  document.querySelectorAll("[data-config-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
