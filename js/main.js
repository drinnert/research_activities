/* ==========================================================================
   APPLICATION DE LA CONFIGURATION ET DES DONNÉES À LA PAGE
   ==========================================================================
   INUTILE de modifier ce fichier pour personnaliser le site :
   il lit SITE_CONFIG (js/config.js) et SITE_DATA (js/data.js), puis
   les applique à la page. Le mécanisme utilisé :

   - data-config="chemin"        : remplit le texte de l'élément
   - data-config-src="chemin"    : remplit l'attribut src (images)
   - data-config-mailto="chemin" : remplit le texte ET le lien e-mail
   - la box à onglets est construite depuis config.tabs
   - l'onglet de type "publications" est construit depuis SITE_DATA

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

  // 4. E-mails : data-config-mailto="..." remplit le texte et le lien
  document.querySelectorAll("[data-config-mailto]").forEach((el) => {
    const value = getValue(el.getAttribute("data-config-mailto"));
    if (value !== undefined) {
      el.textContent = value;
      el.setAttribute("href", "mailto:" + value);
    }
  });

  // 5. Couleurs : on crée des variables CSS utilisables dans css/style.css
  const root = document.documentElement;
  root.style.setProperty("--color-primary", config.colors.primary);
  root.style.setProperty("--color-primary-dark", config.colors.primaryDark);
  root.style.setProperty("--color-text", config.colors.text);
  root.style.setProperty("--color-background", config.colors.background);

  // 6. Box à onglets : construite depuis config.tabs et SITE_DATA
  buildTabs(config.tabs);

  // 7. Année automatique pour le copyright du pied de page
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

    // Panneau de contenu associé à l'onglet :
    // - type "publications" : liste construite depuis js/data.js
    // - sinon : contenu texte simple
    const panel = document.createElement("div");
    panel.className = "tab-panel";
    if (tab.type === "publications") {
      panel.appendChild(buildPublications(SITE_DATA.publications));
    } else {
      panel.textContent = tab.content;
    }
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

/*
 * Construit la liste des publications classée par année
 * (plus récente en premier), à partir de SITE_DATA.publications.
 * Chaque publication possède un bouton "Abstract" qui affiche
 * ou masque son texte complémentaire.
 */
function buildPublications(publications) {
  const container = document.createElement("div");
  const sorted = [...publications].sort((a, b) => b.year - a.year);

  let currentYear = null;
  let list = null;

  sorted.forEach((pub) => {
    // Nouvelle année : titre d'année + nouvelle liste
    if (pub.year !== currentYear) {
      currentYear = pub.year;
      const heading = document.createElement("h3");
      heading.className = "pub-year";
      heading.textContent = currentYear;
      container.appendChild(heading);
      list = document.createElement("ul");
      list.className = "pub-list";
      container.appendChild(list);
    }

    const item = document.createElement("li");
    item.className = "pub-item";

    const title = document.createElement("p");
    title.className = "pub-title";
    title.textContent = pub.title;

    const authors = document.createElement("p");
    authors.className = "pub-authors";
    authors.textContent = pub.authors;

    // Revue : affichée en gras et en italique (voir css/style.css)
    const journal = document.createElement("p");
    journal.className = "pub-journal";
    journal.textContent = pub.journal;

    // Bouton déroulant "Abstract" et son contenu masqué par défaut
    const abstractButton = document.createElement("button");
    abstractButton.type = "button";
    abstractButton.className = "pub-abstract-button";
    abstractButton.textContent = "Abstract";
    abstractButton.setAttribute("aria-expanded", "false");

    const abstract = document.createElement("div");
    abstract.className = "pub-abstract";
    abstract.textContent = pub.abstract;
    abstract.hidden = true;

    abstractButton.addEventListener("click", () => {
      abstract.hidden = !abstract.hidden;
      abstractButton.setAttribute("aria-expanded", String(!abstract.hidden));
    });

    item.appendChild(title);
    item.appendChild(authors);
    item.appendChild(journal);
    item.appendChild(abstractButton);
    item.appendChild(abstract);
    list.appendChild(item);
  });

  return container;
}
