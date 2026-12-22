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
   - les onglets de type "publications" et "conferences" sont construits
     depuis les collections correspondantes de SITE_DATA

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
 *
 * Trois formes d'onglet dans config.tabs :
 * - { label, content }                  : contenu texte simple
 * - { label, type: "publications" }     : liste depuis SITE_DATA.publications
 * - { label, type: "conferences", note } : liste depuis
 *   SITE_DATA.conferences, avec une note en italique optionnelle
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
    if (tab.type === "publications") {
      panel.appendChild(buildPublications(SITE_DATA.publications));
    } else if (tab.type === "conferences") {
      // Note optionnelle en italique au-dessus de la liste
      if (tab.note) {
        const note = document.createElement("p");
        note.className = "entry-note";
        note.textContent = tab.note;
        panel.appendChild(note);
      }
      panel.appendChild(buildConferences(SITE_DATA.conferences));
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
 * Construit la ligne des auteurs à partir d'une chaîne
 * "Prénom Nom, Prénom Nom".
 * Si "highlighted" est fourni, l'auteur dont le nom correspond
 * exactement est surligné (souligné).
 */
function buildAuthors(authors, highlighted) {
  const p = document.createElement("p");
  p.className = "entry-authors";
  authors.split(",").forEach((name, index) => {
    if (index > 0) p.appendChild(document.createTextNode(", "));
    const clean = name.trim();
    if (highlighted && clean === highlighted) {
      const strong = document.createElement("strong");
      strong.className = "author-highlight";
      strong.textContent = clean;
      p.appendChild(strong);
    } else {
      p.appendChild(document.createTextNode(clean));
    }
  });
  return p;
}

/*
 * Construit un lien externe : l'URL et le texte affiché sont fournis.
 * Le lien s'ouvre dans un nouvel onglet.
 */
function buildLink(url, label) {
  const link = document.createElement("a");
  link.className = "entry-link";
  link.href = url;
  link.textContent = label;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

/*
 * Construit une liste d'entrées classée par année
 * (plus récente en premier). Chaque année a son titre souligné
 * d'une ligne noire (classes entry-* de css/style.css).
 * "renderItem" doit retourner l'élément <li> d'une entrée.
 */
function buildYearGroups(entries, renderItem) {
  const container = document.createElement("div");
  const sorted = [...entries].sort((a, b) => b.year - a.year);

  let currentYear = null;
  let list = null;

  sorted.forEach((entry) => {
    // Nouvelle année : titre d'année + nouvelle liste
    if (entry.year !== currentYear) {
      currentYear = entry.year;
      const heading = document.createElement("h3");
      heading.className = "entry-year";
      heading.textContent = currentYear;
      container.appendChild(heading);
      list = document.createElement("ul");
      list.className = "entry-list";
      container.appendChild(list);
    }
    list.appendChild(renderItem(entry));
  });

  return container;
}

/*
 * Onglet "International Publications" :
 * titre en gras, auteurs, revue en italique, liens "Journal
 * Publication" et "Pre-print" (si renseignés), et bouton déroulant
 * "Abstract" qui affiche le résumé sur fond grisé.
 */
function buildPublications(publications) {
  return buildYearGroups(publications, (pub) => {
    const item = document.createElement("li");
    item.className = "entry-item";

    const title = document.createElement("p");
    title.className = "entry-title";
    title.textContent = pub.title;

    // Revue : affichée en italique (voir css/style.css)
    const journal = document.createElement("p");
    journal.className = "entry-venue";
    journal.textContent = pub.journal;

    // Ligne de liens sous la revue : "Journal Publication" et
    // "Pre-print" (ce dernier uniquement si le lien n'est pas vide)
    const links = document.createElement("p");
    links.className = "entry-links";

    if (pub.journal_link) {
      links.appendChild(buildLink(pub.journal_link, "Journal Publication"));
    }
    if (pub["pre-print"]) {
      links.appendChild(buildLink(pub["pre-print"], "Pre-print"));
    }

    // Bouton déroulant "Abstract" et son contenu masqué par défaut
    const abstractButton = document.createElement("button");
    abstractButton.type = "button";
    abstractButton.className = "entry-abstract-button";
    abstractButton.textContent = "Abstract";
    abstractButton.setAttribute("aria-expanded", "false");

    const abstract = document.createElement("div");
    abstract.className = "entry-abstract";
    abstract.textContent = pub.abstract;
    abstract.hidden = true;

    abstractButton.addEventListener("click", () => {
      abstract.hidden = !abstract.hidden;
      abstractButton.setAttribute("aria-expanded", String(!abstract.hidden));
    });

    item.appendChild(title);
    item.appendChild(buildAuthors(pub.authors));
    item.appendChild(journal);
    if (links.children.length > 0) item.appendChild(links);
    item.appendChild(abstractButton);
    item.appendChild(abstract);
    return item;
  });
}

/*
 * Onglet "Conference Communications" :
 * titre en gras, auteurs (avec surlignage possible d'un auteur),
 * conférence en italique, et mention "Invited" uniquement si
 * invited = "true" dans js/data.js.
 */
function buildConferences(conferences) {
  return buildYearGroups(conferences, (conf) => {
    const item = document.createElement("li");
    item.className = "entry-item";

    const title = document.createElement("p");
    title.className = "entry-title";
    title.textContent = conf.title;

    // Conférence : affichée en italique (voir css/style.css)
    const venue = document.createElement("p");
    venue.className = "entry-venue";
    venue.textContent = conf.conference;

    item.appendChild(title);
    item.appendChild(buildAuthors(conf.authors, conf.highlightedAuthor));
    item.appendChild(venue);

    // "Invited" affiché uniquement si invited = "true" dans les données
    if (String(conf.invited) === "true") {
      const invited = document.createElement("span");
      invited.className = "entry-invited";
      invited.textContent = "Invited";
      item.appendChild(invited);
    }

    return item;
  });
}
