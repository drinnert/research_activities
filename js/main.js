/* ==========================================================================
   APPLICATION DE LA CONFIGURATION À LA PAGE
   ==========================================================================
   INUTILE de modifier ce fichier pour personnaliser le site :
   il lit simplement SITE_CONFIG (défini dans js/config.js) et l'applique
   à la page. Le mécanisme utilisé :

   - data-config="chemin"     : remplit le texte de l'élément
   - data-config-src="chemin" : remplit l'attribut src (images)
   - la box à onglets est construite automatiquement depuis config.tabs

   Exemple : <h1 data-config="intro.name"></h1> est rempli avec
   SITE_CONFIG.intro.name.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const config = SITE_CONFIG;

  // Petit utilitaire : retrouver une valeur imbriquée comme "intro.name"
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

  // 3. Images : tous les éléments data-config-src="..." reçoivent une source
  document.querySelectorAll("[data-config-src]").forEach((el) => {
    const value = getValue(el.getAttribute("data-config-src"));
    if (value !== undefined) el.setAttribute("src", value);
  });

  // 4. Couleurs : on crée des variables CSS utilisables dans css/style.css
  const root = document.documentElement;
  root.style.setProperty("--color-primary", config.colors.primary);
  root.style.setProperty("--color-primary-dark", config.colors.primaryDark);
  root.style.setProperty("--color-text", config.colors.text);
  root.style.setProperty("--color-background", config.colors.background);

  // 5. Box à onglets : construite automatiquement depuis config.tabs
  buildTabs(config.tabs);

  // 6. Année automatique pour le copyright du pied de page
  document.querySelectorAll("[data-config-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});

/*
 * Construit la box à onglets dans l'élément #tabs-box.
 * Le premier onglet est actif par défaut.
 * Clic sur un onglet : il devient actif et son panneau de contenu s'affiche,
 * les autres panneaux sont masqués.
 */
function buildTabs(tabs) {
  const box = document.getElementById("tabs-box");
  if (!box || !Array.isArray(tabs) || tabs.length === 0) return;

  const header = document.createElement("div");
  header.className = "tabs-header";
  const panels = [];

  tabs.forEach((tab, index) => {
    // Bouton d'onglet dans l'en-tête de la box
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tab-button" + (index === 0 ? " active" : "");
    button.textContent = tab.label;

    // Panneau de contenu associé à l'onglet
    const panel = document.createElement("div");
    panel.className = "tab-panel";
    panel.textContent = tab.content;
    if (index !== 0) panel.hidden = true;
    panels.push(panel);

    button.addEventListener("click", () => {
      // Désactiver tous les onglets et masquer tous les panneaux
      box.querySelectorAll(".tab-button").forEach((b) => b.classList.remove("active"));
      panels.forEach((p) => { p.hidden = true; });
      // Activer l'onglet cliqué et afficher son panneau
      button.classList.add("active");
      panel.hidden = false;
    });

    header.appendChild(button);
  });

  box.appendChild(header);
  panels.forEach((panel) => box.appendChild(panel));
}
