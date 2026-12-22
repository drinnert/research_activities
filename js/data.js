/* ==========================================================================
   DONNÉES DU SITE — BASE DE DONNÉES DES PUBLICATIONS
   ==========================================================================
   Ce fichier contient les DONNÉES du site (contrairement à config.js
   qui contient l'apparence et les textes de mise en page).

   Pour chaque publication, renseignez :
     year    : année de publication (nombre, ex. 2024)
     title   : titre de la publication
     authors : auteurs (noms séparés par des virgules)
     journal : revue (affichée en gras et en italique)
     abstract: texte complémentaire, affiché en cliquant sur
               le bouton "Abstract" de la publication

   Les publications sont automatiquement classées par année
   (plus récentes en premier) dans l'onglet
   "International Publications".

   Ajoutez, supprimez ou dupliquez des entrées pour modifier la liste.
   ========================================================================== */

const SITE_DATA = {
  publications: [
    {
      year: 2024,
      title: "Titre de la publication 1",
      authors: "Prénom Nom, Prénom Nom",
      journal: "Nom de la revue",
      abstract: "Résumé de la publication 1 : contexte, méthode, résultats...",
    },
    {
      year: 2023,
      title: "Titre de la publication 2",
      authors: "Prénom Nom",
      journal: "Nom de la revue",
      abstract: "Résumé de la publication 2 : contexte, méthode, résultats...",
    },
    // Ajoutez vos publications ici...
  ],
};
