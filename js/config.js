/* ==========================================================================
   CONFIGURATION DU SITE — LE FICHIER À PERSONNALISER EN PRIORITÉ
   ==========================================================================
   Comment utiliser ce fichier :
   1. Modifiez les valeurs ci-dessous (textes entre guillemets, couleurs).
   2. Enregistrez le fichier.
   3. Ouvrez index.html dans votre navigateur : le site se met à jour.

   Pour une simple personnalisation, ne touchez PAS aux autres fichiers.
   ========================================================================== */

const SITE_CONFIG = {

  /* ---------- Informations générales ---------- */

  // Titre du site : il apparaît dans l'onglet du navigateur et dans l'en-tête.
  siteTitle: "Mon premier site",

  // Description du site : elle apparaît dans l'onglet du navigateur.
  siteDescription: "La description de mon premier site",

  // Votre nom : il est affiché dans le pied de page.
  author: "Votre nom",


  /* ---------- Couleurs ----------
     Utilisez des codes hexadécimaux, par exemple "#2563eb" (bleu). */

  colors: {
    primary: "#2563eb",      // Couleur principale : boutons, liens, accents
    primaryDark: "#1e40af",  // Variante sombre : survol des boutons
    text: "#1f2937",         // Couleur du texte principal
    background: "#ffffff",   // Couleur de fond de la page
  },


  /* ---------- Contenu de la page d'accueil ---------- */

  hero: {
    title: "Bienvenue sur mon site",          // Grand titre de la page
    subtitle: "Une phrase courte pour présenter votre site.", // Sous-titre
    buttonLabel: "En savoir plus",            // Texte du bouton
    buttonLink: "#propos",                    // Destination du bouton (# = section de la page)
  },

  about: {
    title: "À propos",                        // Titre de la section
    content: "Présentez-vous ici : qui vous êtes, ce que vous faites, ce qui vous passionne...",
  },

  footer: {
    text: "Première version de mon site",     // Phrase affichée dans le pied de page
  },
};
