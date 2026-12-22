/* ==========================================================================
   DONNÉES DU SITE — BASE DE DONNÉES
   ==========================================================================
   Ce fichier contient les DONNÉES du site (contrairement à config.js
   qui contient l'apparence et les textes de mise en page).
   Il contient deux collections :

   - publications : onglet "International Publications"
   - conferences  : onglet "Conference Communications"

   Les entrées de chaque collection sont automatiquement classées
   par année (plus récentes en premier).
   ========================================================================== */

const SITE_DATA = {

  /* ---------- Publications ----------
     Pour chaque publication, renseignez :
       year         : année de publication (nombre, ex. 2024)
       title        : titre de la publication (affiché en gras)
       authors      : auteurs (noms séparés par des virgules)
       journal      : revue (affichée en italique)
       journal_link : lien vers la publication sur le site de la revue
                      (texte du lien : "Journal Publication")
       "pre-print"  : lien vers la prépublication. La clé est écrite
                      entre guillemets à cause du tiret. Laissez ""
                      pour masquer le lien "Pre-print".
       abstract     : texte complémentaire, affiché sur fond grisé en
                      cliquant sur le bouton "Abstract" */

  publications: [
    {
      year: 2024,
      title: "Titre de la publication 1",
      authors: "Prénom Nom, Prénom Nom",
      journal: "Nom de la revue",
      journal_link: "https://example.com/article-1",
      "pre-print": "https://example.com/preprint-1",
      abstract: "Résumé de la publication 1 : contexte, méthode, résultats...",
    },
    {
      year: 2023,
      title: "Titre de la publication 2",
      authors: "Prénom Nom",
      journal: "Nom de la revue",
      journal_link: "https://example.com/article-2",
      "pre-print": "", // vide : le lien "Pre-print" ne s'affichera pas
      abstract: "Résumé de la publication 2 : contexte, méthode, résultats...",
    },
    // Ajoutez vos publications ici...
  ],


  /* ---------- Communications en conférence ----------
     Pour chaque communication, renseignez :
       year              : année (nombre)
       title             : titre de la communication (affiché en gras)
       authors           : auteurs (noms séparés par des virgules)
       highlightedAuthor : OPTIONNEL. Nom exact d'un auteur à surligner
                           (souligné). Ommettez la ligne pour n'en
                           surligner aucun.
       conference        : intitulé de la conférence (affiché en italique)
       invited           : "true" affiche le texte "Invited",
                           "false" le masque */

  conferences: [
    {
      year: 2024,
      title: "Titre de la communication 1",
      authors: "Prénom Nom, Prénom Nom",
      highlightedAuthor: "Prénom Nom",
      conference: "Nom de la conférence",
      invited: "true",
    },
    {
      year: 2023,
      title: "Titre de la communication 2",
      authors: "Prénom Nom",
      conference: "Nom de la conférence",
      invited: "false",
    },
    // Ajoutez vos communications ici...
  ],
};
